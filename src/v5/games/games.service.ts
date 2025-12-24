import { Injectable, Query } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { InjectModel } from '@nestjs/sequelize';
import { Game } from './games.model';
import { TournamentsService } from '../tournaments/tournaments.service';
import { TeamTournament } from '../teams/team-tournament.module';
import { Round } from '../rounds/rounds.model';
import { Tournament } from '../tournaments/tournaments.model';
import { Pool } from '../pools/pools.model';
import * as moment from 'moment';
import { GameDraftService } from '../game-draft/game-draft.service';
import { Sequelize } from 'sequelize-typescript';
import { TournamentProgramItemsService } from '../tournament-program-items/tournament-program-items.service';
import { Exception } from 'handlebars';
import CheckGameDto from './dto/input/check-game.dto';
import { CourtsService } from '../courts/courts.service';
import { Op } from 'sequelize';
import { Court } from '../courts/courts.model';
import { Venue } from '../venues/venues.model';
import { UserRoles } from '../roles/user-roles.module';
import { User } from '../users/users.model';
import { ClubVenues } from '../clubs/club_venue.model';
import { TimeSlotsService } from '../time-slots/time-slots.service';
import { VenueSeasonSport } from '../venues/venue_season-sport.module';
import SaveDateCourtForGame from './dto/input/save-date-court-for-game.dto';
import SetOrganizerClubDto from './dto/input/set-organizer-club.dto';
import { TournamentGroupService } from '../tournament-group/tournament-group.service';
import { ClubsService } from '../clubs/clubs.service';
import { Team } from '../teams/teams.model';
import { TournamentGroup } from '../tournament-group/tournament-group.model';
import { TournamentConfig } from '../tournament-configs/tournament-configs.model';
import { ConflictsService } from '../conflicts/conflicts.service';
import { TournamentConfigsService } from '../tournament-configs/tournament-configs.service';
import { Conflict } from '../conflicts/conflicts.model';
import { RolesEnum } from '../../../libs/enums/role.enum';
import { TeamsService } from '../teams/teams.service';
import { ReservationsService } from '../reservations/reservations.service';
import { TimeSlot } from '../time-slots/time-slots.model';
import { ReservationType } from '../reservation-types/reservation-types.model';
import { BlockedPeriodsService } from '../blocked-periods/blocked-periods.service';
import { BlockedPeriod } from '../blocked-periods/blocked-periods.model';
import { SuggestionsService } from '../suggestions/suggestions.service';
import { DateUtilsService } from 'src/utils/date/date-service';
import { GamePlan } from '../game-plan/game-plan.model';
import { Referee } from '../referee/referee.model';
import { MessagesService } from '../messages/messages.service';
import { GamePenalty } from '../game-penalties/game-penalties.model';
import { Suggestion } from '../suggestions/suggestions.model';

@Injectable()
export class GamesService extends CommonService<Game> {
  constructor(
    @InjectModel(Game) private gameRepository: typeof Game,
    private tournamentService: TournamentsService,
    private gameDraftService: GameDraftService,
    private tournamentProgramItemService: TournamentProgramItemsService,
    private courtService: CourtsService,
    private timeSlotsService: TimeSlotsService,
    private tournamentGroupService: TournamentGroupService,
    private clubService: ClubsService,
    private conflictService: ConflictsService,
    private tournamentConfigService: TournamentConfigsService,
    private teamsService: TeamsService,
    private reservationsService: ReservationsService,
    private blockedPeriodsService: BlockedPeriodsService,
    private suggestionsService: SuggestionsService,
    private dateUtilsService: DateUtilsService,
    private messageService: MessagesService,
  ) {
    super(Game);
  }

  async createAllTournamentGames(
    tournamentId: number,
    seasonSportId: number | string,
  ) {
    await this.gameDraftService.deleteByCondition({
      tournamentId: tournamentId,
    });

    const tournament = await this.tournamentService.findOne({
      where: {
        id: tournamentId,
        deleted: false,
      },
      include: [TeamTournament, Round, Pool],
      order: [
        [Tournament.associations.pools, 'name', 'asc'],
        [Tournament.associations.rounds, 'id', 'asc'],
      ],
    });

    for (const pool of tournament.pools) {
      const poolTeamCount = pool.teamsCount;
      const evenTeams = poolTeamCount % 2 == 0;

      const maxRounds =
        pool.gamesBetween * (evenTeams ? poolTeamCount - 1 : poolTeamCount);

      const poolTeams = tournament.teamTournaments
        .filter((team) => team.poolId === pool.id)
        .sort(() => Math.random() - 0.5);

      let poolKey = 0;
      for (let i = 0; i < poolTeams.length; i++) {
        poolTeams[i].poolKey = ++poolKey;
        await poolTeams[i].save();
      }

      if (poolKey === poolTeamCount) {
        const roundsArray = [];
        let teamRoundPositions = Array.from(
          { length: poolTeamCount },
          (_, i) => i + 1,
        );
        if (tournament.rounds.length) {
          for (
            let i = 0;
            i < tournament.rounds.length &&
            (roundsArray.length < maxRounds || tournament.roundType == 1);
            i++
          ) {
            const round = tournament.rounds[i];

            if (!round.forceCross && !round.deleted) {
              const gamesSameMasterRound =
                tournament.roundType === 1 ? maxRounds : 1;

              for (
                let roundSubIndex = 1;
                roundSubIndex <= gamesSameMasterRound;
                roundSubIndex++
              ) {
                let termDate = moment(round.toDate).format('YYYY-MM-DD');

                if (round.type >= 1) {
                  termDate = moment(round.fromDate)
                    .add(2, 'days')
                    .format('YYYY-MM-DD');
                }

                roundsArray.push({
                  id: round.id,
                  matrix: teamRoundPositions,
                  tournamentId: +tournamentId,
                  poolId: pool.id,
                  termDate: termDate,
                  roundNumber: round.number,
                });

                teamRoundPositions = this.generateNewTeamRoundPositions(
                  teamRoundPositions,
                  evenTeams,
                );

                if (round.type == 2) {
                  roundsArray.push({
                    id: round.id,
                    matrix: [...teamRoundPositions],
                    tournamentId: +tournamentId,
                    poolId: pool.id,
                    termDate: round.toDate,
                    roundNumber: round.number + 1,
                  });
                  teamRoundPositions = this.generateNewTeamRoundPositions(
                    teamRoundPositions,
                    evenTeams,
                  );
                }
              }
            } else if (!round.deleted && round.forceCross) {
              let termDate = moment(round.toDate).format('YYYY-MM-DD');

              if (round.type >= 1) {
                termDate = moment(round.fromDate)
                  .add(2, 'days')
                  .format('YYYY-MM-DD');
              }

              roundsArray.push({
                id: round.id,
                matrix: [...teamRoundPositions],
                tournamentId: +tournamentId,
                poolId: null,
                termDate: termDate,
                roundNumber: round.number,
              });
            }
          }

          let switchHomeAway = false;
          let switchHomeAwayCross = false;
          let switchHomeAwayIndex = 0;
          let switchFirstKey = false;
          let otherPoolKeys = [1, 2, 3, 4, 5, 6, 7, 8, 9];

          const gameDraftData = [];
          let programItems = [];
          if (tournament.tournamentProgramId) {
            programItems = await this.tournamentProgramItemService.findAll({
              attributes: [
                'roundNumber',
                'id',
                'homeKey',
                'awayKey',
                'tournamentProgramId',
              ],
              where: {
                tournamentProgramId: tournament.tournamentProgramId,
              },
            });
          }
          for (const round of roundsArray) {
            if (!round.poolId) {
              const gameDraftParameters = {
                roundId: round.id,
                poolId: null,
                tournamentId: round.tournamentId,
                termDate: round.termDate,
                roundNumber: round.roundNumber,
                poolIdCrossMaster: switchHomeAwayCross ? 430 : pool.id,
                poolIdCrossSlave: switchHomeAwayCross ? pool.id : 430,
                homeKey: 0,
                awayKey: 0,
              };

              for (let masterPoolKey = 1; masterPoolKey <= 5; masterPoolKey++) {
                if (switchHomeAwayCross) {
                  gameDraftParameters.homeKey = otherPoolKeys[masterPoolKey];
                  gameDraftParameters.awayKey = masterPoolKey;
                } else {
                  gameDraftParameters.homeKey = masterPoolKey;
                  gameDraftParameters.awayKey = otherPoolKeys[masterPoolKey];
                }

                gameDraftData.push(gameDraftParameters);
              }

              otherPoolKeys = [
                otherPoolKeys[4],
                ...otherPoolKeys.slice(0, 4),
                ...otherPoolKeys.slice(5),
              ];

              switchHomeAwayCross = !switchHomeAwayCross;
            } else {
              switchHomeAwayIndex++;

              if (
                (switchHomeAwayIndex > poolTeamCount - 1 && evenTeams) ||
                (switchHomeAwayIndex > poolTeamCount && !evenTeams)
              ) {
                switchHomeAway = !switchHomeAway;
                switchFirstKey = false;
                switchHomeAwayIndex = 1;
              }

              const gameDraftParameters = {
                roundId: round.id,
                poolId: round.poolId,
                tournamentId: round.tournamentId,
                termDate: round.termDate,
                roundNumber: round.roundNumber,
                homeKey: 0,
                awayKey: 0,
              };

              if (!tournament.tournamentProgramId) {
                const arrayMatrix = round.matrix;

                let homeIndex = 0;
                let awayIndex = arrayMatrix.length - 1;
                while (homeIndex < awayIndex) {
                  let homeKey = arrayMatrix[homeIndex];
                  let awayKey = arrayMatrix[awayIndex];

                  if ((homeKey === 1 || awayKey === 1) && evenTeams) {
                    if (switchFirstKey) {
                      const keyVariable = awayKey;
                      awayKey = homeKey;
                      homeKey = keyVariable;
                    }
                    switchFirstKey = !switchFirstKey;
                  }
                  gameDraftParameters.homeKey = switchHomeAway
                    ? awayKey
                    : homeKey;

                  gameDraftParameters.awayKey = switchHomeAway
                    ? homeKey
                    : awayKey;

                  gameDraftData.push({ ...gameDraftParameters });
                  homeIndex++;
                  awayIndex--;
                }
              } else {
                const roundProgramItems = programItems.filter(
                  (item) => item.roundNumber === round.roundNumber,
                );

                for (const item of roundProgramItems) {
                  gameDraftParameters.homeKey = item.homeKey;
                  gameDraftParameters.awayKey = item.awayKey;

                  gameDraftData.push({ ...gameDraftParameters });
                }
              }
            }
          }
          await this.gameDraftService.createMany(gameDraftData);
        }
      } else {
        return new Exception(
          `Team Count Error: The pool contains (${poolKey}) teams, which doesn't match the (${poolTeamCount}) teams listed for the tournament’s pool. Please review the details and try again.`,
        );
      }
    }
    return await this.createGamesFromDraft(tournamentId, seasonSportId);
  }

  private generateNewTeamRoundPositions(
    teamRoundPositions: Array<number>,
    evenTeams: boolean,
  ) {
    let newTeamRoundPositions: any[];

    if (evenTeams) {
      newTeamRoundPositions = [
        teamRoundPositions[0],
        teamRoundPositions[teamRoundPositions.length - 1],
        ...teamRoundPositions.slice(1, -1),
      ];
    } else {
      newTeamRoundPositions = [
        teamRoundPositions[teamRoundPositions.length - 1],
        ...teamRoundPositions.slice(0, -1),
      ];
    }
    return newTeamRoundPositions;
  }

  private async createGamesFromDraft(
    tournamentId: number,
    seasonSportId: number | string,
  ) {
    const gameDrafts = await this.gameDraftService.findAll({
      where: { tournamentId },
      order: [['id', 'asc']],
      include: [
        {
          model: TeamTournament,
          as: 'homeTeamTournament',
          foreignKey: {
            poolId: Sequelize.col('poolId'),
          },
          where: {
            tournamentId: +tournamentId,
          },
          required: true,
        },
        {
          model: TeamTournament,
          as: 'guestTeamTournament',
          foreignKey: {
            poolId: Sequelize.col('poolId'),
          },
          where: {
            tournamentId: +tournamentId,
          },
          required: true,
        },
      ],
    });
    const gameData = [];
    const lastGame = await this.model.findOne({
      order: [['id', 'desc']],
    });
    let gameNumber = lastGame?.number ? lastGame?.number : 0;
    await this.model.update(
      {
        isDeleted: true,
      },
      {
        where: {
          tournamentId: +tournamentId,
        },
      },
    );

    for (const gameDraft of gameDrafts) {
      gameData.push({
        roundId: gameDraft.roundId,
        poolId: gameDraft.poolId,
        tournamentId: gameDraft.tournamentId,
        statusId: 1,
        number: ++gameNumber,
        draftId: gameDraft.id,
        date: gameDraft.termDate,
        originalTermDate: gameDraft.termDate,
        homeKey: gameDraft.homeKey,
        awayKey: gameDraft.awayKey,
        seasonSportId: seasonSportId,
        teamIdHome: gameDraft.homeTeamTournament.teamId,
        teamIdAway: gameDraft.guestTeamTournament.teamId,
      });
    }

    return await this.model.bulkCreate(gameData);
  }

  async deleteTournamentGames(tournamentId: number) {
    return await this.model.destroy({
      where: { tournamentId },
    });
  }

  async changeHomeAway(gameId: number, user: User) {
    const game = await this.findOne({ where: { id: gameId } });
    const homeId = game.teamIdHome;
    game.teamIdHome = game.teamIdAway;
    game.teamIdAway = homeId;

    await this.messageService.create({
      userId: user.id,
      typeId: 5,
      toId: game.id,
      restriction: 2,
      html: `Match ${game.number} has switched home grounds.`,
    });
    return await game.save();
  }

  async checkGame(id: number, checkGameDto: CheckGameDto) {
    const game = await this.findOne({
      where: { id },
      include: [
        Court,
        Game.associations.homeTeam,
        Game.associations.guestTeam,
        Tournament,
      ],
    });
    const errors = [];
    let time = checkGameDto.time;
    let date = checkGameDto.date;
    let courtId = checkGameDto.courtId;

    if (checkGameDto.suggestionId) {
      const suggestion = await this.suggestionsService.findOne({
        where: {
          id: checkGameDto.suggestionId,
        },
      });

      time = suggestion.time;

      date = suggestion.date;
      courtId = suggestion.courtId;
    }

    if (time <= '07:59' || time >= '22:01') {
      errors.push({
        message: moment(time, 'HH:mm').format('HH:mm') + ' is incorrect.',
        header: 'Incorrect time:',
        type: 'time',
        status: 'warning',
      });
    }

    let courtIds = [];
    const court = await this.courtService.findOne({
      where: { id: courtId },
    });
    const courtBlocks = await this.courtService.findAll({
      where: {
        [Op.or]: {
          parentId: courtId,
          id: {
            [Op.in]: court?.parentId ? [court.id, court.parentId] : [court.id],
          },
        },
      },
    });

    if (courtBlocks.length) {
      courtIds = courtIds.concat(courtBlocks.map((block) => block.id));
    }

    const gameDate = new Date(date);

    const blockedPeriod = await this.blockedPeriodsService.findOne({
      where: {
        [Op.or]: [
          { blockAll: true },
          { '$tournamentGroups.id$': game.tournament.tournamentGroupId },
        ],
        startDate: { [Op.lte]: gameDate },
        endDate: { [Op.gte]: gameDate },
        seasonSportId: game.seasonSportId,
      },
      subQuery: false,
      include: [BlockedPeriod.associations.tournamentGroups],
    });

    if (blockedPeriod) {
      errors.push({
        type: 'blockedPeriod',
        header: 'Blocked Periods',
        status: 'danger',
        message: `${moment(gameDate).format('YYYY-MM-DD')} is blocked by the association: ${blockedPeriod.title}`,
      });
    }

    const minusDayDate = new Date(gameDate);
    minusDayDate.setDate(gameDate.getDate() - 1);
    const plusDayDate = new Date(gameDate);
    plusDayDate.setDate(gameDate.getDate() + 1);
    const otherGames = await this.findAll({
      where: {
        [Op.and]: [
          {
            statusId: {
              [Op.gt]: 3,
            },
            isDeleted: false,
            id: { [Op.not]: game.id },
          },
          {
            [Op.or]: {
              teamIdHome: { [Op.in]: [game.teamIdHome, game.teamIdAway] },
              teamIdAway: { [Op.in]: [game.teamIdHome, game.teamIdAway] },
            },
          },
          {
            date: {
              [Op.gte]: minusDayDate,
              [Op.lte]: plusDayDate,
            },
          },
        ],
      },
      include: [
        {
          model: Court,
          include: [Venue],
        },
        Game.associations.homeTeam,
        Game.associations.guestTeam,
      ],
    });

    for (const otherGame of otherGames) {
      errors.push({
        type: 'conflict',
        header: 'Conflict match:',
        status: 'danger',
        message: `#${otherGame.number} ${otherGame.homeTeam.tournamentName} - ${otherGame.guestTeam.tournamentName} ${otherGame.date} ${otherGame.time ? moment(otherGame.time, 'HH:mm').format('HH:mm') : ''} ${otherGame.court?.venue?.name ? otherGame.court?.venue?.name : ''}`,
      });
    }

    const otherGamesCourt = await this.findAll({
      where: {
        statusId: {
          [Op.gt]: 3,
        },
        isDeleted: false,
        id: { [Op.not]: game.id },
        date: date,
        courtId: { [Op.in]: courtIds },
        time: { [Op.gte]: '07:59', [Op.lte]: '22:00' },
      },
      include: [
        Game.associations.homeTeam,
        Game.associations.guestTeam,
        {
          model: Court,
          include: [Venue],
        },
        Tournament,
      ],
      order: [['time', 'asc']],
    });

    for (const otherGame of otherGamesCourt) {
      errors.push({
        type: 'court',
        header: 'Other matches on the same court/day:',
        status: 'info',
        message: `${moment(otherGame.time, 'HH:mm:ss').format('HH:mm')} #${otherGame.number} ${otherGame.tournament.shortName} ${otherGame.homeTeam.tournamentName} - ${otherGame.guestTeam.tournamentName}`,
      });
    }

    if (time && courtId) {
      const endTime = moment(time, 'HH:mm').add(90, 'minutes').format('HH:mm');

      const reservation = await this.reservationsService.findOne({
        where: {
          isDeleted: false,
          gameId: {
            [Op.or]: [
              {
                [Op.not]: game.id,
              },
              {
                [Op.is]: null,
              },
            ],
          },
          [Op.or]: [
            {
              startTime: {
                [Op.gte]: time,
                [Op.lte]: endTime,
              },
            },
            {
              endTime: {
                [Op.gte]: time,
                [Op.lte]: endTime,
              },
            },
            {
              endTime: {
                [Op.gt]: endTime,
              },
              startTime: {
                [Op.lt]: time,
              },
            },
          ],
        },
        include: [
          {
            model: TimeSlot,
            where: {
              courtId: courtId,
              date: date,
              expiration: { [Op.gte]: moment().format('YYYY-MM-DD') },
            },
            required: true,
          },
          ReservationType,
        ],
      });

      if (reservation) {
        errors.push({
          type: 'reservation',
          header: 'The court is reserved:',
          status: 'danger',
          message: `${moment(reservation.startTime, 'HH:mm').format('HH:mm')} to ${moment(reservation.endTime, 'HH:mm').format('HH:mm')} ${reservation.text ? reservation.text : reservation.type.text}`,
        });
      }
    }

    const teamCoaches = await UserRoles.findAll({
      where: {
        roleId: { [Op.in]: [5, 6, 7] },
        teamId: { [Op.in]: [game.teamIdAway, game.teamIdHome] },
        userRoleApprovedByUserId: { [Op.gt]: 0 },
      },
      include: [User],
    });

    for (const coach of teamCoaches) {
      const coachOtherTeams = await UserRoles.findAll({
        where: {
          roleId: { [Op.in]: [5, 6, 7] },
          userId: coach.userId,
          teamId: { [Op.not]: coach.teamId, [Op.gt]: 0 },
          userRoleApprovedByUserId: { [Op.gt]: 0 },
        },
      });

      const coachOtherTeamIds = coachOtherTeams.map((team) => team.teamId);

      if (coachOtherTeamIds.length) {
        const otherCoachGames = await this.findAll({
          where: {
            statusId: {
              [Op.gt]: 3,
            },
            isDeleted: false,
            id: { [Op.not]: game.id },
            date: date,
            [Op.or]: {
              teamIdHome: { [Op.in]: coachOtherTeamIds },
              teamIdAway: { [Op.in]: coachOtherTeamIds },
            },
          },
          include: [
            Game.associations.homeTeam,
            Game.associations.guestTeam,
            {
              model: Court,
              include: [Venue],
            },
            Tournament,
          ],
          order: [['time', 'asc']],
        });

        if (otherCoachGames.length) {
          for (const otherGame of otherCoachGames) {
            errors.push({
              type: 'coach',
              header: 'Conflicts regarding coaches:',
              status: 'warning',
              message: `${coach.user.name} have other match on the same day: ${otherGame.time ? moment(otherGame.time, 'HH:mm').format('HH:mm') : ''} #${otherGame.number} ${otherGame.homeTeam.tournamentName} - ${otherGame.guestTeam.tournamentName}`,
            });
          }
        }
      }
    }

    const venueId = court?.venueId;
    const checkHome = await ClubVenues.findOne({
      where: {
        venueId: venueId,
        clubId: game.homeTeam.clubId,
      },
    });
    const checkAway = await ClubVenues.findOne({
      where: {
        venueId: venueId,
        clubId: game.guestTeam.clubId,
      },
    });

    let team = 'Home Team';
    let checkClubId = game.homeTeam.clubId;

    if (!checkHome && checkAway) {
      team = 'The guest team';
      checkClubId = game.guestTeam.clubId;
    }

    const times = await this.timeSlotsService.findAll({
      where: {
        isDeleted: false,
        clubId: checkClubId,
        date: date,
        courtId: courtId,
        expiration: { [Op.gte]: moment().format('YYYY-MM-DD') },
      },
    });

    if (times.length) {
      if (!errors.length) {
        errors.push({
          type: 'success',
          header: 'All checks OK!',
          status: 'success',
          message: ``,
        });
      }
      errors.push({
        type: 'team',
        header: "Times' information:",
        status: 'info',
        message: `${team} has the court ${moment(date).format('DD-MMM-YYYY')} from ${moment(times[0].startTime, 'HH:mm').format('HH:mm')} to ${moment(times[0].endTime, 'HH:mm').format('HH:mm')}`,
      });
    } else {
      errors.push({
        type: 'team',
        header: "Times' information:",
        status: 'warning',
        message: `${team} don't have time on ${moment(date).format('DD-MMM-YYYY')}`,
      });
    }

    return errors;
  }

  async getCourts(id: number) {
    const game = await this.findOne({
      where: { id },
      include: [Game.associations.homeTeam, Game.associations.guestTeam],
    });

    const clubVenuesForHomeTeam = await ClubVenues.findAll({
      where: {
        clubId: game.organizerClubId
          ? game.organizerClubId
          : game.homeTeam.clubId,
      },
    });

    const clubVenuesForGuestTeam = await ClubVenues.findAll({
      where: {
        clubId: game.guestTeam.clubId,
      },
    });

    const venueSeasonSports = await VenueSeasonSport.findAll({
      where: {
        seasonSportId: game.seasonSportId,
      },
    });

    const additionalCourts = await this.courtService.findAll({
      where: {
        venueId: {
          [Op.in]: venueSeasonSports.map(
            (venueSeasonSport) => venueSeasonSport.venueId,
          ),
        },
      },
      order: [[Court.associations.venue, 'name'], ['name']],
      include: [Venue],
    });

    if (clubVenuesForHomeTeam.length || clubVenuesForGuestTeam.length) {
      const courtsHomeTeam = await this.courtService.findAll({
        where: {
          venueId: {
            [Op.in]: clubVenuesForHomeTeam.map(
              (clubVenue) => clubVenue.venueId,
            ),
          },
        },
        order: [[Court.associations.venue, 'name'], ['name']],
        include: [Venue],
      });

      const courtsGuestTeam = await this.courtService.findAll({
        where: {
          venueId: {
            [Op.in]: clubVenuesForGuestTeam.map(
              (clubVenue) => clubVenue.venueId,
            ),
          },
        },
        order: [[Court.associations.venue, 'name'], ['name']],
        include: [Venue],
      });

      return {
        home_team_courts: courtsHomeTeam,
        guest_team_courts: courtsGuestTeam,
        additional_courts: additionalCourts,
      };
    }

    return {
      home_team_courts: [],
      guest_team_courts: [],
      additional_courts: additionalCourts,
    };
  }

  async saveDateTimeAndCourt(
    id: number,
    saveDateAndCourtDto: SaveDateCourtForGame,
    user: User,
  ) {
    const game = await this.findOne({
      where: { id },
      include: [
        Tournament,
        Game.associations.homeTeam,
        Game.associations.guestTeam,
      ],
    });
    let statusId = 7;

    let time = saveDateAndCourtDto.time ? saveDateAndCourtDto.time : game.time;
    let date = saveDateAndCourtDto.date ? saveDateAndCourtDto.date : game.date;
    let courtId = saveDateAndCourtDto.courtId
      ? saveDateAndCourtDto.courtId
      : game.courtId;

    if (saveDateAndCourtDto.suggestionId) {
      const suggestion = await this.suggestionsService.findOne({
        where: { id: saveDateAndCourtDto.suggestionId },
      });

      const court = await this.courtService.findOne({
        where: { id: suggestion.courtId },
        include: [Venue],
      });

      if (saveDateAndCourtDto.isAcceptedSuggestion) {
        time = suggestion.time;
        date = suggestion.date;
        courtId = suggestion.courtId;

        suggestion.acceptedBy = user.id;
        suggestion.acceptedDate = moment().toDate();
        await suggestion.save();
      } else {
        await this.messageService.create({
          userId: user.id,
          typeId: 5,
          toId: id,
          restriction: 1,
          html: `Moving match ${game.number} to ${moment(date).format('YYYY-MM-DD')} ${moment(time).format('HH:mm')} ${court.venue.name} ${court.name} is DENIED!`,
        });

        suggestion.rejectedBy = user.id;
        suggestion.rejectedDate = moment().toDate();
        await suggestion.save();

        if (!game.time) {
          statusId = 1;
        } else if (!game.courtId) {
          statusId = 2;
        }
      }
    } else if (
      !user.roles.find(
        (role) =>
          role.description === RolesEnum.SUPER_ADMIN ||
          user.roles.find(
            (role) => role.description === RolesEnum.ASSOCIATION_ADMIN,
          ),
      )
    ) {
      if (
        date !== game.date ||
        moment(time).format('HH:mm') !== moment(game.time).format('HH:mm')
      ) {
        statusId = 4;
        await this.suggestionsService.updateByCondition(
          {
            gameId: game.id,
            acceptedBy: { [Op.is]: null },
            rejectedBy: { [Op.is]: null },
          },
          {
            rejectedBy: user.id,
            rejectedDate: moment().toDate(),
          },
        );

        const court = await this.courtService.findOne({
          where: { id: courtId },
          include: [Venue],
        });

        const suggestion = await this.suggestionsService.create({
          date: date,
          time: time,
          courtId: courtId,
          gameId: game.id,
          requestedBy: user.id,
          requestedDate: moment().toDate(),
        });

        await this.messageService.create({
          userId: user.id,
          typeId: 6,
          toId: suggestion.id,
          restriction: 1,
          html: `Match ${game.number} ${game.tournament.shortName} ${game.homeTeam.tournamentName} - ${game.guestTeam.tournamentName} would like to be moved to ${moment(date).format('YYYY-MM-DD')} ${time} ${court.venue.name} ${court.name}`,
        });

        await this.messageService.create({
          userId: user.id,
          typeId: 7,
          toId: game.id,
          restriction: 1,
          html: `The match would like to be moved to ${moment(date).format('YYYY-MM-DD')} ${time} ${court.venue.name} ${court.name}`,
        });
        // todo delete refs from game
      } else if (courtId !== game.courtId) {
        // todo notify CM, Coaches and others game.js 1278
      }
    }

    let response: boolean;
    if (statusId === 7) {
      response = await this.update(id, {
        time: time,
        date: date,
        courtId: courtId,
        statusId: statusId,
      });

      if (
        !saveDateAndCourtDto.suggestionId ||
        saveDateAndCourtDto.isAcceptedSuggestion
      ) {
        const court = await this.courtService.findOne({
          where: { id: courtId },
          include: [Venue],
        });

        const message = `Match ${game.number} has moved to ${moment(date).format('YYYY-MM-DD')} ${time} ${court.venue.name} ${court.name}`;
        await this.messageService.create({
          userId: user.id,
          typeId: 5,
          toId: id,
          restriction: 0,
          html: message,
        });

        if (
          !user.roles.find(
            (role) =>
              role.description === RolesEnum.SUPER_ADMIN ||
              user.roles.find(
                (role) => role.description === RolesEnum.ASSOCIATION_ADMIN,
              ),
          )
        ) {
          await this.messageService.create({
            userId: user.id,
            typeId: 1,
            toId: id,
            restriction: 0,
            html: message,
          });
          await this.messageService.create({
            userId: user.id,
            typeId: 1,
            toId: 1874, // Lars account id
            restriction: 0,
            html: message,
          });
        }
      }
    } else {
      response = await this.update(id, {
        statusId: statusId,
      });
    }

    await this.updateReservation(id);
    if (time && date && courtId) {
      await this.checkForConflicts(id);
    }
    return response;
  }

  async updateReservation(gameId: number) {
    await this.reservationsService.updateByCondition(
      { gameId: gameId },
      { isDeleted: true },
    );

    const game = await this.findOne({
      where: {
        id: gameId,
      },
      include: [
        {
          model: Tournament,
          include: [TournamentGroup],
        },
        Game.associations.homeTeam,
        Game.associations.guestTeam,
      ],
    });

    if (game.time && game.courtId) {
      const tournamentConfig = await this.tournamentConfigService.findOne({
        where: { id: game.tournament.tournamentGroup.tournamentConfigsId },
      });

      const timeStart = moment(game.time, 'HH:mm')
        .subtract(tournamentConfig.minimumWarmupMinutes, 'minutes')
        .format('HH:mm');
      const timeEnd = moment(game.time, 'HH:mm')
        .add(tournamentConfig.expectedDurationMinutes, 'minutes')
        .format('HH:mm');

      const reservation = await this.reservationsService.findOne({
        where: {
          isDeleted: false,
          [Op.or]: [
            {
              startTime: {
                [Op.gte]: timeStart,
                [Op.lte]: timeEnd,
              },
            },
            {
              endTime: {
                [Op.gte]: timeStart,
                [Op.lte]: timeEnd,
              },
            },
            {
              endTime: {
                [Op.gt]: timeEnd,
              },
              startTime: {
                [Op.lt]: timeStart,
              },
            },
          ],
        },
        include: [
          {
            model: TimeSlot,
            where: {
              courtId: game.courtId,
              date: game.date,
            },
            required: true,
          },
        ],
      });

      if (reservation) {
        return false;
      }

      const timeSlots = await this.timeSlotsService.findAll({
        where: {
          courtId: game.courtId,
          date: game.date,
          expiration: { [Op.gte]: moment().format('YYYY-MM-DD') },
          [Op.or]: [
            {
              startTime: {
                [Op.lte]: timeStart,
              },
              endTime: {
                [Op.gt]: timeStart,
              },
            },
            {
              startTime: {
                [Op.lt]: timeEnd,
              },
              endTime: {
                [Op.gte]: timeEnd,
              },
            },
          ],
        },
      });

      const reservationsData = [];
      for (const timeSlot of timeSlots) {
        reservationsData.push({
          gameId: game.id,
          timeSlotId: timeSlot.id,
          startTime: timeStart,
          endTime: timeEnd,
          clubId: game.homeTeam.clubId,
          typeId: 2,
          text: `Match #${game.number} ${game.tournament.shortName} ${game.homeTeam.tournamentName} - ${game.guestTeam.tournamentName}`,
        });
      }

      return await this.reservationsService.bulkCreate(reservationsData);
    }
  }

  async setOrganizerClub(
    id: number,
    setOrganizerClubDto: SetOrganizerClubDto,
    user: User,
  ) {
    const game = await this.findOne({
      where: { id },
    });

    const club = await this.clubService.findOne({
      where: { id: setOrganizerClubDto.clubId },
    });

    game.organizerClubId = club.id;
    await game.save();
    if (setOrganizerClubDto.forWholeGroup && game.poolId && game.roundId) {
      return await this.model.update(
        {
          organizerClubId: club.id,
        },
        {
          where: {
            poolId: game.poolId,
            roundId: game.roundId,
          },
        },
      );
    }
    await this.messageService.create({
      userId: user.id,
      typeId: 5,
      toId: game.id,
      restriction: 2,
      html: `${club.name} has been assigned the role of match organizer for the match. At the Grand Prix, this applies to all matches at the event.`,
    });

    return true;
  }

  async getGames(@Query() queryParams: any, user: User) {
    const {
      orderBy,
      orderDirection,
      page,
      limit,
      searchTerm,
      tournamentGroupId,
      clubId,
      teamId,
      venueId,
      type,
      courtId,
      period,
      mine,
      userId,
      seasonSportId,
      ...query
    } = queryParams;
    let searchConditions = {
      [Op.and]: [{ seasonSportId: seasonSportId }],
      ...query,
    };

    if (tournamentGroupId) {
      const tournamentGroup = await this.tournamentGroupService.findOne({
        where: { id: tournamentGroupId },
        include: [Game, Tournament],
      });

      searchConditions[Op.and].push({
        [Op.or]: [
          { groupId: tournamentGroup.id },
          {
            tournamentId: {
              [Op.in]: tournamentGroup.tournaments.map(
                (tournament) => tournament.id,
              ),
            },
          },
        ],
      });
    }

    if (clubId) {
      const club = await this.clubService.findOne({
        where: { id: clubId },
        include: [Team],
      });
      if (club) {
        searchConditions[Op.and].push({
          [Op.or]: [
            {
              teamIdHome: {
                [Op.in]: club.teams.map((team) => team.id),
              },
            },
            {
              teamIdAway: {
                [Op.in]: club.teams.map((team) => team.id),
              },
            },
          ],
        });
      }
    }

    if (teamId) {
      searchConditions[Op.and].push({
        [Op.or]: [
          {
            teamIdHome: teamId,
          },
          {
            teamIdAway: teamId,
          },
        ],
      });
    }

    if (venueId) {
      const courts = await this.courtService.findAll({
        where: { venueId: venueId },
      });
      searchConditions[Op.and].push({
        courtId: { [Op.in]: courts.map((court) => court.id) },
      });
    }

    const isAdmin = user.roles.some(
      (role) =>
        role.description === RolesEnum.SUPER_ADMIN ||
        role.description === RolesEnum.ASSOCIATION_ADMIN,
    );
    if (type === 'conflicts' || type === 'conflictsExcludeTimes') {
      if (isAdmin) {
        const conflicts = await this.conflictService.findAll({
          where: {
            ignoreAssociations: false,
            [Op.or]: {
              startTime: { [Op.not]: '' },
              blockedAssociation: { [Op.not]: null },
            },
          },
        });

        searchConditions = {
          id: { [Op.in]: conflicts.map((conflict) => conflict.gameId) },
          ...searchConditions,
        };
      } else {
        const userClubs = user.userRoles
          .map((role) => role.clubId)
          .filter((clubId) => !!clubId);
        const teams = await this.teamsService.findAll({
          where: {
            clubId: { [Op.in]: userClubs },
          },
          attributes: ['id'],
        });

        const userTeamIds = teams.map((team) => team.id);

        const conflictsHome = await this.conflictService.findAll({
          where: {
            ignoreHome: false,
            ...(type === 'conflictsExcludeTimes'
              ? {
                  [Op.or]: {
                    startTime: { [Op.not]: '' },
                    blockedAssociation: { [Op.not]: null },
                    blockedTeam: { [Op.not]: null },
                    gamesToClose: { [Op.not]: '' },
                    gamesOnCourt: { [Op.not]: '' },
                    reservations: { [Op.not]: null },
                    coaches: { [Op.not]: '' },
                  },
                }
              : {}),
          },
          attributes: ['gameId'],
        });

        const conflictsAway = await this.conflictService.findAll({
          where: {
            [Op.or]: {
              [Op.and]: {
                ignoreHome: false,
              },
            },
          },
          attributes: ['gameId'],
        });

        searchConditions[Op.and].push({
          [Op.or]: [
            {
              id: { [Op.in]: conflictsHome.map((conflict) => conflict.gameId) },
              teamIdHome: { [Op.in]: userTeamIds },
            },
            {
              id: { [Op.in]: conflictsAway.map((conflict) => conflict.gameId) },
              teamIdAway: { [Op.in]: userTeamIds },
            },
          ],
        });
      }
    } else if (type === 'attention') {
      const conditions: any = [
        {
          [Op.or]: {
            courtId: { [Op.is]: null },
            time: { [Op.is]: null },
            statusId: { [Op.gt]: 0, [Op.lt]: 5 },
          },
        },
      ];
      if (!isAdmin) {
        const userClubs = user.userRoles
          .map((role) => role.clubId)
          .filter((clubId) => !!clubId);
        const teams = await this.teamsService.findAll({
          where: {
            clubId: { [Op.in]: userClubs },
          },
          attributes: ['id'],
        });

        conditions.push({
          [Op.or]: {
            teamIdHome: { [Op.in]: teams.map((team) => team.id) },
            teamIdAway: { [Op.in]: teams.map((team) => team.id) },
          },
        });
      }
      searchConditions[Op.and].push(...conditions);
    }

    if (mine) {
      let teams: Array<Team> = [];

      const clubIds = user.userRoles
        .filter((userRole) => userRole.roleId === 1)
        .map((userRole) => userRole.clubId);

      if (clubIds) {
        teams = await this.teamsService.findAll({
          where: {
            clubId: { [Op.in]: clubIds },
          },
          attributes: ['id'],
        });
      }
      const userTeams = user.userRoles
        .map((role) => role.teamId)
        .filter((teamId) => !!teamId);

      let userTeamIds: Array<number> = teams.map((team) => team.id);

      if (userTeams.length) {
        teams = await this.teamsService.findAll({
          where: {
            id: { [Op.in]: userTeams },
          },
          attributes: ['id'],
        });

        userTeamIds = userTeamIds.concat(teams.map((team) => team.id));
      }

      searchConditions[Op.and].push({
        [Op.or]: [
          {
            teamIdHome: { [Op.in]: userTeamIds },
          },
          {
            teamIdAway: { [Op.in]: userTeamIds },
          },
        ],
      });
    }

    if (courtId) {
      searchConditions[Op.and].push({
        courtId: courtId,
      });
    }

    if (period && period.length === 2) {
      searchConditions[Op.and].push({
        date: {
          [Op.gte]: period[0],
          [Op.lte]: period[1],
        },
      });
    }

    if (userId) {
      const userRoles = await UserRoles.findAll({
        where: {
          userId: userId,
          roleId: { [Op.in]: [5, 6, 7, 8, 9] },
          seasonSportId: seasonSportId,
          userRoleApprovedByUserId: { [Op.gt]: 0 },
        },
      });

      const userTeamIds = userRoles.map((role) => role.teamId);

      searchConditions[Op.and].push({
        [Op.or]: [
          {
            teamIdHome: { [Op.in]: userTeamIds },
          },
          {
            teamIdAway: { [Op.in]: userTeamIds },
          },
        ],
      });
    }

    if (searchTerm) {
      searchConditions[Op.and].push({ number: { [Op.eq]: searchTerm } });
    }

    let order: Array<
      | [string, string]
      | [typeof Game.associations.court, string, string]
      | [typeof Game.associations.homeTeam, string, string]
      | [typeof Game.associations.guestTeam, string, string]
    >;

    if (orderBy === 'court') {
      order = [
        [
          Game.associations.court,
          'name',
          orderDirection ? orderDirection : 'ASC',
        ],
      ];
    } else if (orderBy === 'homeTeam') {
      order = [
        [
          Game.associations.homeTeam,
          'tournamentName',
          orderDirection ? orderDirection : 'ASC',
        ],
      ];
    } else if (orderBy === 'guestTeam') {
      order = [
        [
          Game.associations.guestTeam,
          'tournamentName',
          orderDirection ? orderDirection : 'ASC',
        ],
      ];
    } else if (orderBy === 'tournament') {
      order = [
        [
          Game.associations.tournament,
          'shortName',
          orderDirection ? orderDirection : 'ASC',
        ],
      ];
    } else {
      order = [
        [orderBy ? orderBy : 'date', orderDirection ? orderDirection : 'ASC'],
      ];
    }

    return await this.findAndCountAll({
      where: { ...searchConditions },
      order: [...order, ['time', 'ASC']],
      limit: limit ? limit : 20,
      offset: ((page ? page : 1) - 1) * (limit ? limit : 20),
      include: [
        Tournament,
        Game.associations.homeTeam,
        Game.associations.guestTeam,
        {
          model: Court,
          include: [Venue],
        },
        Conflict,
      ],
    });
  }

  async getGamesCount(@Query() queryParams: any) {
    const { type, ...query } = queryParams;
    let searchConditions = { [Op.and]: [], ...query };

    if (type === 'conflicts' || type === 'conflictsExcludeTimes') {
      const conflicts = await this.conflictService.findAll({
        where: {
          ignoreAssociations: false,
          [Op.or]: {
            startTime: { [Op.not]: '' },
            blockedAssociation: { [Op.not]: null },
          },
        },
      });

      searchConditions = {
        id: { [Op.in]: conflicts.map((conflict) => conflict.gameId) },
        ...searchConditions,
      };
    } else if (type === 'attention') {
      const conditions: any = [
        {
          [Op.or]: {
            courtId: { [Op.is]: null },
            time: { [Op.is]: null },
            statusId: { [Op.gt]: 0, [Op.lt]: 5 },
          },
        },
      ];
      searchConditions[Op.and].push(...conditions);
    }

    return await Game.count({
      where: { ...searchConditions },
    });
  }

  async checkForConflicts(gameId: number) {
    const game = await this.findOne({
      where: { id: gameId },
      include: [
        {
          model: Tournament,
          include: [TournamentGroup],
        },
        Court,
        Game.associations.guestTeam,
        Game.associations.homeTeam,
      ],
    });
    const tournamentConfig = await this.tournamentConfigService.findOne({
      where: { id: game.tournament.tournamentGroup.tournamentConfigsId },
    });

    let startTimeConflict = '';
    let blockedPeriodError = '';
    let gameToClose = '';
    let otherGameOnTheSameCourt = '';
    let reservationConflict = '';
    let hasCourt = '';
    let coaches = '';

    let gameTimeAccepted = false;
    if (game.time && game.date && game.courtId) {
      if (game.time) {
        const acceptedSuggestion = await this.suggestionsService.findOne({
          where: {
            acceptedBy: { [Op.not]: null },
            gameId: game.id,
          },
          order: [['id', 'DESC']],
        });

        if (acceptedSuggestion) {
          gameTimeAccepted =
            acceptedSuggestion.time === game.time &&
            acceptedSuggestion.date === game.date &&
            acceptedSuggestion.courtId === game.courtId;
        }

        const time = acceptedSuggestion ? acceptedSuggestion.time : game.time;
        const earliestStart = tournamentConfig.earliestStart;
        const latestStart = tournamentConfig.latestStart;
        if (time < earliestStart && !gameTimeAccepted) {
          startTimeConflict = `The match is before ${moment(earliestStart, 'HH:mm').format('HH:mm')}, which according to the association is the earliest start in ${game.tournament.shortName}`;
        } else if (time > latestStart && !gameTimeAccepted) {
          startTimeConflict = `The match is after ${moment(latestStart, 'HH:mm').format('HH:mm')}, which according to the association is the latest start in ${game.tournament.shortName}`;
        }
      }
      let courtIds = [];
      if (game.courtId) {
        const courtBlocks = await this.courtService.findAll({
          where: {
            [Op.or]: {
              parentId: game.courtId,
              id: {
                [Op.in]: game.court.parentId
                  ? [game.courtId, game.court.parentId]
                  : [game.courtId],
              },
            },
          },
        });

        if (courtBlocks.length) {
          courtIds = courtIds.concat(courtBlocks.map((block) => block.id));
        }
      }

      const gameDate = new Date(game.date);

      const blockedPeriod = await this.blockedPeriodsService.findOne({
        where: {
          [Op.or]: [
            { blockAll: true },
            { '$tournamentGroups.id$': game.tournament.tournamentGroupId },
          ],
          startDate: { [Op.lte]: gameDate },
          endDate: { [Op.gte]: gameDate },
          seasonSportId: game.seasonSportId,
        },
        subQuery: false,
        include: [TournamentGroup],
      });
      if (blockedPeriod) {
        blockedPeriodError = `${moment(gameDate).format('YYYY-MM-DD')} is blocked by the association: ${blockedPeriod.title}`;
      }
      const minusDayDate = new Date(gameDate);
      minusDayDate.setDate(gameDate.getDate() - 1);
      const plusDayDate = new Date(gameDate);
      plusDayDate.setDate(gameDate.getDate() + 1);

      const otherGame = await this.findOne({
        where: {
          [Op.and]: [
            {
              statusId: {
                [Op.gt]: 1,
              },
              isDeleted: false,
              id: { [Op.not]: game.id },
            },
            {
              [Op.or]: {
                teamIdHome: { [Op.in]: [game.teamIdHome, game.teamIdAway] },
                teamIdAway: { [Op.in]: [game.teamIdHome, game.teamIdAway] },
              },
            },
            {
              date: {
                [Op.gte]: minusDayDate,
                [Op.lte]: plusDayDate,
              },
            },
          ],
        },
        include: [
          {
            model: Court,
            include: [Venue],
          },
          Game.associations.homeTeam,
          Game.associations.guestTeam,
        ],
      });
      if (otherGame) {
        gameToClose = `Match #${otherGame.number} ${otherGame.homeTeam.tournamentName} - ${otherGame.guestTeam.tournamentName} ${otherGame.date} ${otherGame.time ? moment(otherGame.time, 'HH:mm').format('HH:mm') : ''} ${otherGame.court?.venue?.name ? otherGame.court?.venue?.name : ''} is too close according to rules on rest days.`;
      }

      const timeStart = moment(game.time, 'HH:mm')
        .subtract(tournamentConfig.minimumWarmupMinutes, 'minutes')
        .format('HH:mm');
      const timeEnd = moment(game.time, 'HH:mm')
        .add(tournamentConfig.expectedDurationMinutes, 'minutes')
        .format('HH:mm');

      const otherGameCourt = await this.findOne({
        where: {
          statusId: {
            [Op.gte]: 6,
          },
          isDeleted: false,
          id: { [Op.not]: game.id },
          date: game.date,
          courtId: { [Op.in]: courtIds },
          time: {
            [Op.or]: [
              {
                [Op.and]: [
                  Sequelize.literal(
                    `("Game"."time" - INTERVAL '1 minute' * "tournament->tournamentGroup->tournamentConfig"."minimumWarmupMinutes") > '${timeStart}'`,
                  ),
                  Sequelize.literal(
                    `("Game"."time" - INTERVAL '1 minute' * "tournament->tournamentGroup->tournamentConfig"."minimumWarmupMinutes") < '${timeEnd}'`,
                  ),
                ],
              },
              {
                [Op.and]: [
                  Sequelize.literal(
                    `("Game"."time" + INTERVAL '1 minute' * "tournament->tournamentGroup->tournamentConfig"."expectedDurationMinutes") > '${timeStart}'`,
                  ),
                  Sequelize.literal(
                    `("Game"."time" - INTERVAL '1 minute' * "tournament->tournamentGroup->tournamentConfig"."expectedDurationMinutes") < '${timeEnd}'`,
                  ),
                ],
              },
            ],
          },
        },
        include: [
          Game.associations.homeTeam,
          Game.associations.guestTeam,
          {
            model: Tournament,
            attributes: ['id', 'tournamentGroupId', 'shortName'],
            include: [
              {
                model: TournamentGroup,
                attributes: ['id', 'tournamentConfigsId'],
                include: [
                  {
                    model: TournamentConfig,
                    attributes: [
                      'id',
                      'minimumWarmupMinutes',
                      'expectedDurationMinutes',
                    ],
                  },
                ],
              },
            ],
          },
        ],
        order: [['time', 'asc']],
      });

      if (otherGameCourt) {
        otherGameOnTheSameCourt = `Match on the same court #${otherGameCourt.number} ${otherGameCourt.tournament.shortName} ${otherGameCourt.homeTeam.tournamentName} - ${otherGameCourt.guestTeam.tournamentName} ${moment(otherGameCourt.date).format('YYYY-MM-DD')} ${moment(otherGameCourt.time, 'HH:mm:ss').format('HH:mm')} is too close`;
      }

      const endTime = moment(game.time, 'HH:mm')
        .add(90, 'minutes')
        .format('HH:mm:ss');

      const reservation = await this.reservationsService.findOne({
        where: {
          isDeleted: false,
          gameId: {
            [Op.or]: [
              {
                [Op.not]: game.id,
              },
              {
                [Op.is]: null,
              },
            ],
          },
          [Op.or]: [
            {
              startTime: {
                [Op.gte]: game.time,
                [Op.lte]: endTime,
              },
            },
            {
              endTime: {
                [Op.gte]: game.time,
                [Op.lte]: endTime,
              },
            },
            {
              endTime: {
                [Op.gt]: endTime,
              },
              startTime: {
                [Op.lt]: game.time,
              },
            },
          ],
        },
        include: [
          {
            model: TimeSlot,
            where: {
              courtId: game.courtId,
              date: game.date,
              expiration: { [Op.gte]: moment().format('YYYY-MM-DD') },
            },
            required: true,
          },
          ReservationType,
        ],
      });

      if (reservation) {
        reservationConflict = `The court is reserved for other purposes ${moment(reservation.startTime, 'HH:mm').format('HH:mm')} to ${moment(reservation.endTime, 'HH:mm').format('HH:mm')} ${reservation.text ? reservation.text : reservation.type.text}`;
      }

      const teamCoaches = await UserRoles.findAll({
        where: {
          roleId: { [Op.in]: [5, 6, 7] },
          teamId: { [Op.in]: [game.teamIdAway, game.teamIdHome] },
          userRoleApprovedByUserId: { [Op.gt]: 0 },
        },
        include: [User],
      });

      for (const coach of teamCoaches) {
        const coachOtherTeams = await UserRoles.findAll({
          where: {
            roleId: { [Op.in]: [5, 6, 7] },
            userId: coach.userId,
            teamId: { [Op.not]: coach.teamId, [Op.gt]: 0 },
            userRoleApprovedByUserId: { [Op.gt]: 0 },
          },
        });

        const coachOtherTeamIds = coachOtherTeams.map((team) => team.teamId);

        if (coachOtherTeamIds.length) {
          const otherCoachGames = await this.findAll({
            where: {
              statusId: {
                [Op.gt]: 1,
              },
              isDeleted: false,
              id: { [Op.not]: game.id },
              date: game.date,
              [Op.or]: {
                teamIdHome: { [Op.in]: coachOtherTeamIds },
                teamIdAway: { [Op.in]: coachOtherTeamIds },
              },
            },
            include: [
              Game.associations.homeTeam,
              Game.associations.guestTeam,
              {
                model: Court,
                include: [Venue],
              },
              {
                model: Tournament,
                attributes: ['id', 'tournamentGroupId'],
                include: [
                  {
                    model: TournamentGroup,
                    attributes: ['id', 'tournamentConfigsId'],
                    include: [
                      {
                        model: TournamentConfig,
                        attributes: [
                          'id',
                          'minimumWarmupMinutes',
                          'expectedDurationMinutes',
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
            order: [['time', 'asc']],
          });

          for (const otherGame of otherCoachGames) {
            const otherGameTournamentConfig =
              await this.tournamentConfigService.findOne({
                where: {
                  id: otherGame.tournament.tournamentGroup.tournamentConfigsId,
                },
              });

            let otherGameStartTime = moment(otherGame.time, 'HH:mm')
              .subtract(
                -otherGameTournamentConfig.minimumWarmupMinutes,
                'minutes',
              )
              .format('HH:mm');

            let otherGameEndTime = moment(otherGame.time, 'HH:mm')
              .subtract(
                otherGameTournamentConfig.expectedDurationMinutes,
                'minutes',
              )
              .format('HH:mm');

            if (otherGame.homeTeam.clubId !== game.homeTeam.clubId) {
              otherGameStartTime = moment(otherGameStartTime, 'HH:mm')
                .subtract(-60, 'minutes')
                .format('HH:mm');
              otherGameEndTime = moment(otherGameStartTime, 'HH:mm')
                .subtract(60, 'minutes')
                .format('HH:mm');
            }

            if (
              (timeStart >= otherGameStartTime &&
                timeStart <= otherGameEndTime) ||
              (timeEnd >= otherGameStartTime && timeEnd <= otherGameEndTime)
            ) {
              if (coaches.length) {
                coaches += '<br/>';
              }
              coaches += `${coach.user.name} have other match on the same day: ${otherGame.time ? moment(otherGame.time, 'HH:mm').format('HH:mm') : ''} #${otherGame.number} ${otherGame.tournament.shortName} ${otherGame.homeTeam.tournamentName} - ${otherGame.guestTeam.tournamentName} ${otherGame.court.venue.name}`;
            }
          }
        }
      }
      const times = await this.timeSlotsService.findAll({
        where: {
          isDeleted: false,
          clubId: game.homeTeam.clubId,
          date: game.date,
          courtId: game.courtId,
          expiration: { [Op.gte]: moment().format('YYYY-MM-DD') },
          startTime: {
            [Op.lte]: timeStart,
          },
          endTime: {
            [Op.gte]: timeEnd,
          },
        },
      });

      if (!times.length) {
        hasCourt = `The home team don't have time on the court from ${timeStart} to ${timeEnd}`;
      }
    }
    await this.conflictService.deleteByCondition({
      where: {
        gameId: gameId,
      },
    });
    if (
      hasCourt ||
      otherGameOnTheSameCourt ||
      gameToClose ||
      startTimeConflict ||
      coaches ||
      reservationConflict
    ) {
      return await this.conflictService.create({
        gameId: gameId,
        startTime: startTimeConflict,
        gamesToClose: gameToClose,
        gamesOnCourt: otherGameOnTheSameCourt,
        coaches: coaches,
        hasCourt: hasCourt,
        reservations: reservationConflict,
        blockedAssociation: blockedPeriodError,
      });
    }
  }

  async getGamesWithRefs(queryParams: any) {
    const { seasonSportId, week, prio, status, region, weekday } = queryParams;
    let year: number;
    week < 25
      ? (year = new Date().getFullYear() + 1)
      : (year = new Date().getFullYear());
    const weekDateStart = this.dateUtilsService.getDateOfISOWeek(week, year);
    const weekDateEnd = this.dateUtilsService.addDays(
      new Date(weekDateStart),
      6,
    );
    const prioCondition: any = {};
    const regionCondition: any = {};

    if (prio > 0) {
      prioCondition[Op.eq] = prio;
    } else if (prio == -1) {
      prioCondition[Op.between] = [1, 5];
    } else if (prio == -2) {
      prioCondition[Op.between] = [1, 3];
    } else if (prio == -3) {
      prioCondition[Op.between] = [3, 5];
    } else if (prio == -4) {
      prioCondition[Op.between] = [4, 5];
    } else {
      prioCondition[Op.gt] = 0;
    }

    if (region === 1) {
      regionCondition[Op.between] = [0, 4999];
    } else if (region === 2) {
      regionCondition[Op.between] = [0, 2999];
    } else if (region === 3) {
      regionCondition[Op.between] = [3000, 4999];
    } else if (region === 4) {
      regionCondition[Op.between] = [5000, 9999];
    } else if (region === 5) {
      regionCondition[Op.between] = [5000, 5999];
    } else if (region === 6) {
      regionCondition[Op.between] = [6000, 9999];
    } else if (region === 7) {
      regionCondition[Op.between] = [6000, 6999];
    } else if (region === 8) {
      regionCondition[Op.between] = [7000, 8999];
    } else if (region === 9) {
      regionCondition[Op.between] = [9000, 9999];
    }

    const whereClause: any = {
      date: {
        [Op.gte]: weekDateStart,
        [Op.lte]: weekDateEnd,
      },
    };

    const dayOfWeek = parseInt(weekday, 10);

    if (dayOfWeek === -1) {
      const mondayDate = new Date(weekDateStart);
      mondayDate.setDate(mondayDate.getDate() + 1);

      const fridayDate = new Date(weekDateStart);
      fridayDate.setDate(fridayDate.getDate() + 5);

      whereClause.date = {
        [Op.gte]: mondayDate,
        [Op.lte]: fridayDate,
      };
    } else if (dayOfWeek === -2) {
      const saturdayDate = new Date(weekDateStart);
      saturdayDate.setDate(saturdayDate.getDate() + 6);

      const sundayDate = new Date(weekDateStart);
      sundayDate.setDate(sundayDate.getDate() + 7);

      whereClause[Op.or] = [{ date: saturdayDate }, { date: sundayDate }];
    }

    if (dayOfWeek >= 1 && dayOfWeek <= 7) {
      const targetDate = new Date(weekDateStart);
      targetDate.setDate(targetDate.getDate() + (dayOfWeek - 1));

      whereClause.date = targetDate;
    }

    const allAttributes = Object.keys(GamePlan.getAttributes()).filter(
      (attr) => attr !== 'gameId',
    );

    return await this.gameRepository.findAndCountAll({
      distinct: true,
      order: [
        ['time', 'ASC'],
        ['date', 'ASC'],
      ],
      where: {
        ...whereClause,
        courtId: { [Op.gt]: 0 },
        statusId: { [Op.gt]: 3 },
        isDeleted: false,
        seasonSportId,
      },
      include: [
        Game.associations.homeTeam,
        Game.associations.guestTeam,
        {
          model: Tournament,
          include: [
            {
              model: TournamentGroup,
              include: [
                {
                  model: TournamentConfig,
                  where: {
                    refsPerGame: { [Op.gt]: 0 },
                    ...(Object.keys(prioCondition).length && {
                      refPrio: prioCondition,
                    }),
                  },
                },
              ],
            },
          ],
        },
        {
          model: GamePlan,
          attributes: [
            [Sequelize.fn('ABS', Sequelize.col('gameId')), 'gameId'],
            ...allAttributes,
          ],
          where: {
            ...(status > 0 && { statusId: status }),
            gameRoleId: {
              [Op.in]: [1, 2, 3],
            },
          },
          order: [['gameRoleId', 'DESC']],
          include: [
            {
              model: User,
              include: [{ model: Referee }],
            },
          ],
        },
        {
          model: Court,
          include: [
            {
              model: Venue,
              where: {
                ...(Object.keys(regionCondition).length && {
                  postalCode: regionCondition,
                }),
              },
            },
          ],
        },
      ],
    });
  }

  async postponeMatch(id: number, user: User, message?: string | null) {
    const game = await this.findOne({ where: { id }, include: [Tournament] });
    game.statusId = 3;
    await game.save();

    if (message) {
      const cancelMessage = `The match has been POSTPONED by ${user.name ? user.name : user.email} due to current circumstances. The association will decide on the status of the match in the near future`;
      await this.messageService.create({
        userId: user.id,
        typeId: 8,
        toId: id,
        restriction: 1,
        html: cancelMessage,
      });

      await this.messageService.create({
        userId: user.id,
        typeId: 12,
        toId: id,
        restriction: 1,
        html: cancelMessage,
      });

      await this.messageService.create({
        userId: 1473, // MVP Admin id
        typeId: 1,
        toId: 1874, // Lars account id
        subject: 'CANCELLATION of match',
        restriction: 1,
        html: `${user.name ? user.name : user.email} has cancelled match ${game.number} (${game.tournament.shortName}). The has been given the status POSTPONED. You should check the correspondence of the match to determine the result`,
      });

      await this.messageService.create({
        userId: user.id,
        typeId: 5,
        toId: id,
        restriction: 1,
        html: message,
      });
    } else {
      await this.messageService.create({
        userId: user.id,
        typeId: 10,
        toId: id,
        restriction: 1,
        html: `Match ${game.number} has been given the status <strong>STOPPED</strong> by ${user.name ? user.name : user.email} <br /><br />This means that the planned date (see below) is no longer valid. The parties to the match will set a new time as soon as possible.<br /><br />Remember that you can follow the teams from the MVP App which can be downloaded from the App Store and Google Play`,
      });

      await this.messageService.create({
        userId: user.id, // todo admin id
        typeId: 12,
        toId: id,
        restriction: 1,
        html: `The match has been POSTPONED by ${user.name ? user.name : user.email}`,
      });

      await this.messageService.create({
        userId: user.id, // todo admin id
        typeId: 1,
        toId: 1874, // Lars account id
        restriction: 1,
        html: `${user.name ? user.name : user.email} has reported the request for POSTPONEMENT of match ${game.number} (${game.tournament.shortName}). The match has so far been given the status POSTPONED. You should check the correspondence of the match to determine the result`,
      });
    }

    // todo delete refs from game
  }

  async deleteGame(id: number, user: User) {
    const game = await this.findOne({ where: { id } });
    game.isDeleted = true;
    await game.save();

    await this.messageService.create({
      userId: user.id,
      typeId: 13,
      toId: id,
      restriction: 1,
      html: `Match ${game.number} has been <strong>CANCELLED</strong> by ${user.name ? user.name : user.email}`,
    });

    return true;
  }

  async movedGames(@Query() queryParams: any) {
    const {
      orderBy,
      orderDirection,
      page,
      limit,
      searchTerm,
      tournamentGroupId,
      clubId,
      penaltyStatusId,
      ...query
    } = queryParams;
    let searchConditions = { [Op.and]: [], ...query };

    if (penaltyStatusId !== undefined && penaltyStatusId !== null) {
      searchConditions[Op.and].push({
        penaltyStatusId: {
          [+penaltyStatusId ? Op.gte : Op.eq]: penaltyStatusId,
        },
      });
    }

    searchConditions = await this.generateSearchConditions(
      searchConditions,
      clubId,
      tournamentGroupId,
      searchTerm,
    );

    let order: Array<
      | [string, string]
      | [typeof Game.associations.court, string, string]
      | [typeof Game.associations.homeTeam, string, string]
      | [typeof Game.associations.guestTeam, string, string]
    >;

    if (orderBy === 'homeTeam') {
      order = [
        [
          Game.associations.homeTeam,
          'tournamentName',
          orderDirection ? orderDirection : 'ASC',
        ],
      ];
    } else {
      order = [
        [orderBy ? orderBy : 'date', orderDirection ? orderDirection : 'ASC'],
      ];
    }

    return await this.findAndCountAll({
      where: { ...searchConditions },
      order: [...order, ['time', 'ASC']],
      limit: limit ? limit : 20,
      offset: ((page ? page : 1) - 1) * (limit ? limit : 20),
      include: [
        Tournament,
        Game.associations.homeTeam,
        Game.associations.guestTeam,
        GamePenalty,
        {
          model: Suggestion,
          where: { acceptedBy: { [Op.gt]: 0 } },
          required: true,
        },
      ],
    });
  }

  async cancelledGames(@Query() queryParams: any) {
    const {
      orderBy,
      orderDirection,
      page,
      limit,
      searchTerm,
      tournamentGroupId,
      clubId,
      penaltyStatusId,
      ...query
    } = queryParams;
    let searchConditions = { [Op.and]: [], ...query };

    if (penaltyStatusId !== undefined && penaltyStatusId !== null) {
      searchConditions[Op.and].push({
        penaltyStatusId: {
          [+penaltyStatusId === 2 ? Op.gte : Op.lte]: penaltyStatusId,
        },
      });
    }

    searchConditions = await this.generateSearchConditions(
      searchConditions,
      clubId,
      tournamentGroupId,
      searchTerm,
    );

    let order: Array<
      | [string, string]
      | [typeof Game.associations.court, string, string]
      | [typeof Game.associations.homeTeam, string, string]
      | [typeof Game.associations.guestTeam, string, string]
    >;

    if (orderBy === 'homeTeam') {
      order = [
        [
          Game.associations.homeTeam,
          'tournamentName',
          orderDirection ? orderDirection : 'ASC',
        ],
      ];
    } else {
      order = [
        [orderBy ? orderBy : 'date', orderDirection ? orderDirection : 'ASC'],
      ];
    }

    return await this.findAndCountAll({
      where: {
        ...searchConditions,
        [Op.or]: [
          {
            pointsHome: {
              [Op.or]: {
                [Op.is]: null,
                [Op.eq]: 0,
              },
            },
          },
          {
            pointsAway: {
              [Op.or]: {
                [Op.is]: null,
                [Op.eq]: 0,
              },
            },
          },
        ],
        statusId: 10,
      },
      order: [...order, ['time', 'ASC']],
      limit: limit ? limit : 20,
      offset: ((page ? page : 1) - 1) * (limit ? limit : 20),
      include: [
        {
          model: Tournament,
          where: {
            shortName: { [Op.notILike]: '%GP%' },
          },
          required: true,
        },
        Game.associations.homeTeam,
        Game.associations.guestTeam,
        GamePenalty,
      ],
    });
  }

  async getTeamsByClub(clubId: number) {
    const club = await this.clubService.findOne({
      where: { id: clubId },
      include: [Team],
    });
    if (club) {
      return club.teams.map((team) => team.id);
    }
    return [];
  }

  async generateSearchConditions(
    searchConditions: any,
    clubId: number | undefined | null,
    tournamentGroupId: number | undefined | null,
    searchTerm: string | undefined | null,
  ) {
    if (clubId) {
      const teamIds = await this.getTeamsByClub(clubId);
      searchConditions[Op.and].push({
        [Op.or]: [
          {
            teamIdHome: {
              [Op.in]: teamIds,
            },
          },
          {
            teamIdAway: {
              [Op.in]: teamIds,
            },
          },
        ],
      });
    }

    if (searchTerm) {
      searchConditions[Op.and].push({ number: { [Op.eq]: searchTerm } });
    }

    if (tournamentGroupId) {
      const tournamentGroup = await this.tournamentGroupService.findOne({
        where: { id: tournamentGroupId },
        include: [Game, Tournament],
      });

      searchConditions[Op.and].push({
        [Op.or]: [
          { groupId: tournamentGroup.id },
          {
            tournamentId: {
              [Op.in]: tournamentGroup.tournaments.map(
                (tournament) => tournament.id,
              ),
            },
          },
        ],
      });
    }

    return searchConditions;
  }
}

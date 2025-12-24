import { Injectable } from '@nestjs/common';
import { CourtsService } from '../courts/courts.service';
import { Op } from 'sequelize';
import { GamesService } from '../games/games.service';
import { Tournament } from '../tournaments/tournaments.model';
import { TournamentGroup } from '../tournament-group/tournament-group.model';
import { Game } from '../games/games.model';
import { TimeSlotsService } from '../time-slots/time-slots.service';
import { ReservationsService } from '../reservations/reservations.service';
import { SuggestionsService } from '../suggestions/suggestions.service';
import * as moment from 'moment/moment';
import { Club } from '../clubs/clubs.model';
import { Court } from '../courts/courts.model';
import { ReservationType } from '../reservation-types/reservation-types.model';
import { TimeSlot } from '../time-slots/time-slots.model';
import { TournamentConfig } from '../tournament-configs/tournament-configs.model';
import { Team } from '../teams/teams.model';
import { User } from '../users/users.model';
import { TeamsService } from '../teams/teams.service';
import { UsersService } from '../users/users.service';

export interface EventData {
  gameId?: number;
  title: string;
  start: string;
  end: string;
  backgroundColor: string;
}

@Injectable()
export class CalendarService {
  constructor(
    private courtService: CourtsService,
    private gameService: GamesService,
    private timeSlotService: TimeSlotsService,
    private reservationService: ReservationsService,
    private suggestionService: SuggestionsService,
    private teamService: TeamsService,
    private userService: UsersService,
  ) {}

  async getData(query: any, user: User) {
    const { courtId, seasonSportId, type, coachId } = query;

    const eventData: EventData[] = [];
    const searchConditions: any = [];
    let courtIds: number[] = [];

    if (type === 'mine' || type === 'coach') {
      let teams: Array<Team> = [];

      if (type === 'coach' && coachId) {
        user = await this.userService.findOne({ id: coachId });
      }

      const userTeams = user.userRoles
        .filter(
          (userRole) =>
            userRole.teamId &&
            [5, 6, 7, 8, 9].includes(userRole.roleId) &&
            userRole.seasonSportId === +seasonSportId &&
            userRole.userRoleApprovedByUserId > 0,
        )
        .map((role) => role.teamId);

      let userTeamIds: Array<number> = [];

      if (userTeams.length) {
        teams = await this.teamService.findAll({
          where: {
            id: { [Op.in]: userTeams },
          },
          attributes: ['id'],
        });

        userTeamIds = userTeamIds.concat(teams.map((team) => team.id));
      }

      if (!userTeams.length) {
        const clubIds = user.userRoles
          .filter(
            (userRole) =>
              userRole.roleId === 1 &&
              userRole.seasonSportId === +seasonSportId &&
              userRole.clubId &&
              userRole.userRoleApprovedByUserId > 0,
          )
          .map((userRole) => userRole.clubId);

        if (clubIds) {
          teams = await this.teamService.findAll({
            where: {
              clubId: { [Op.in]: clubIds },
            },
            attributes: ['id'],
          });

          userTeamIds = userTeamIds.concat(teams.map((team) => team.id));
        }
      }

      searchConditions.push({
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

    if (type === 'court' && courtId) {
      const courts = await this.courtService.findAll({
        where: {
          [Op.or]: {
            id: courtId,
            parentId: courtId,
          },
        },
      });

      courtIds = courts.map((court) => court.id);

      if (courtIds && courtIds.length) {
        searchConditions.push({
          courtId: { [Op.in]: courtIds },
        });
      }
    }

    const games = await this.gameService.findAll({
      where: {
        [Op.and]: [
          {
            seasonSportId: seasonSportId,
            statusId: { [Op.gte]: 3 },
            time: { [Op.not]: null },
            isDeleted: false,
          },
          ...searchConditions,
        ],
      },
      order: [
        ['date', 'ASC'],
        ['time', 'asc'],
      ],
      include: [
        {
          model: Tournament,
          include: [
            {
              model: TournamentGroup,
              include: [
                {
                  model: TournamentConfig,
                  attributes: [
                    ['minimumWarmupMinutes', 'warmupMinutes'],
                    ['expectedDurationMinutes', 'expectedDuration'],
                  ],
                },
              ],
            },
          ],
        },
        Game.associations.guestTeam,
        Game.associations.homeTeam,
      ],
    });

    for (const game of games) {
      const gameStart = moment(game.time, 'HH:mm')
        .subtract(
          -(game.tournament.tournamentGroup.tournamentConfig as any)
            .warmupMinutes,
          'minutes',
        )
        .format('HH:mm');
      const gameEnd = moment(game.time, 'HH:mm')
        .subtract(
          (game.tournament.tournamentGroup.tournamentConfig as any)
            .expectedDuration,
          'minutes',
        )
        .format('HH:mm');
      eventData.push({
        gameId: game.id,
        title: `#${game.number} ${game.tournament.shortName}: ${game.homeTeam.tournamentName} - ${game.guestTeam.tournamentName}`,
        start: `${game.date}T${gameStart}`,
        end: `${game.date}T${gameEnd}`,
        backgroundColor: this.getColorFromStatus(game.statusId),
      });
    }

    if (courtIds && courtIds.length) {
      const times = await this.timeSlotService.findAll({
        where: {
          seasonSportId: seasonSportId,
          isDeleted: false,
          courtId: { [Op.in]: courtIds },
        },
        order: [['date', 'ASC']],
        include: [Club, Court],
      });

      for (const time of times) {
        eventData.push({
          title: `${time.court.name} halt time ${time.club?.name ? time.club.name : 'federation'}`,
          start: `${time.date}T${time.startTime}`,
          end: `${time.date}T${time.endTime}`,
          backgroundColor: 'green',
        });
      }

      const reservations = await this.reservationService.findAll({
        where: {
          isDeleted: false,
          gameId: { [Op.is]: null },
        },
        include: [
          ReservationType,
          {
            model: TimeSlot,
            where: {
              seasonSportId: seasonSportId,
              courtId: { [Op.in]: courtIds },
            },
            required: true,
          },
        ],
      });

      for (const reservation of reservations) {
        eventData.push({
          title: `Reservation ${reservation.type.text}`,
          start: `${reservation.timeSlot.date}T${reservation.timeSlot.startTime}`,
          end: `${reservation.timeSlot.date}T${reservation.timeSlot.endTime}`,
          backgroundColor: 'orange',
        });
      }

      const suggestions = await this.suggestionService.findAll({
        where: {
          acceptedBy: { [Op.is]: null },
          rejectedBy: { [Op.is]: null },
          courtId: { [Op.in]: courtIds },
        },
        include: [
          {
            model: Game,
            where: {
              seasonSportId: seasonSportId,
              statusId: { [Op.gt]: 0 },
              isDeleted: false,
            },
            required: true,
            include: [
              {
                model: Tournament,
                include: [
                  {
                    model: TournamentGroup,
                    include: [
                      {
                        model: TournamentConfig,
                        attributes: [
                          ['minimumWarmupMinutes', 'warmupMinutes'],
                          ['expectedDurationMinutes', 'expectedDuration'],
                        ],
                      },
                    ],
                  },
                ],
              },
              Game.associations.guestTeam,
              Game.associations.homeTeam,
            ],
          },
        ],
        order: [
          ['date', 'ASC'],
          ['time', 'asc'],
        ],
      });

      for (const suggestion of suggestions) {
        const gameStart = moment(suggestion.time, 'HH:mm')
          .subtract(
            -(
              suggestion.game.tournament.tournamentGroup.tournamentConfig as any
            ).warmupMinutes,
            'minutes',
          )
          .format('HH:mm');
        const gameEnd = moment(suggestion.time, 'HH:mm')
          .subtract(
            (suggestion.game.tournament.tournamentGroup.tournamentConfig as any)
              .expectedDuration,
            'minutes',
          )
          .format('HH:mm');
        eventData.push({
          gameId: suggestion.game.id,
          title: `Moving in progress: Fight #${suggestion.game.number} ${suggestion.game.tournament.shortName}: ${suggestion.game.homeTeam.tournamentName} - ${suggestion.game.guestTeam.tournamentName}`,
          start: `${suggestion.date}T${gameStart}`,
          end: `${suggestion.date}T${gameEnd}`,
          backgroundColor: 'orange',
        });
      }
    }

    return eventData;
  }

  getColorFromStatus(statusId: number) {
    switch (statusId) {
      case 0:
      case 1:
      case 2:
        return 'FF0000';
      case 3:
      case 4:
        return 'orange';
      default:
        return 'green';
    }
  }
}

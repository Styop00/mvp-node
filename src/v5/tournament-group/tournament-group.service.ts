import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { CommonService } from 'libs/common/common-service';
import { TournamentGroup } from './tournament-group.model';
import { Team } from '../teams/teams.model';
import { League } from '../leagues/leagues.model';
import { Op, WhereOptions } from 'sequelize';
import { TeamTournamentGroup } from '../teams/team-tournamentGroup.module';
import { TeamsService } from '../teams/teams.service';
import { Tournament } from '../tournaments/tournaments.model';

@Injectable()
export class TournamentGroupService extends CommonService<TournamentGroup> {
  constructor(
    @Inject(forwardRef(() => TeamsService))
    private teamsService: TeamsService,
  ) {
    super(TournamentGroup);
  }

  async delete(id: number): Promise<boolean> {
    try {
      await TeamTournamentGroup.destroy({
        where: {
          tournamentGroupId: id,
        },
      });

      await Tournament.destroy({
        where: {
          tournamentGroupId: id,
        },
      });
      const result = await this.model.destroy({
        where: { id } as WhereOptions,
      });
      return result > 0;
    } catch (e) {
      throw new Error(e);
    }
  }

  async getPossibleTeamsForGroup(id: number) {
    const tournamentGroup = await this.findOne({
      where: { id },
      include: [League, Team],
    });
    const similarGroups = await this.findAll({
      where: {
        ageGroup: tournamentGroup.ageGroup,
        gender: tournamentGroup.gender,
      },
      include: [
        {
          model: League,
          required: true,
          where: {
            seasonSportId: tournamentGroup.league.seasonSportId,
          },
        },
      ],
      attributes: ['id'],
    });

    return await this.teamsService.findAll({
      where: {
        id: { [Op.notIn]: tournamentGroup.teams.map((team) => team.id) },
        deleted: false,
      },
      include: [
        {
          model: TeamTournamentGroup,
          required: true,
          where: {
            tournamentGroupId: {
              [Op.in]: similarGroups.map((group) => group.id),
            },
          },
        },
      ],
      order: [['tournamentName', 'ASC']],
    });
  }
}

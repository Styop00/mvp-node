import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { Tournament } from './tournaments.model';
import { Op, WhereOptions } from 'sequelize';
import { PoolsService } from '../pools/pools.service';
import { Team } from '../teams/teams.model';
import { TournamentGroup } from '../tournament-group/tournament-group.model';
import { TeamsService } from '../teams/teams.service';
import { TeamTournament } from '../teams/team-tournament.module';

@Injectable()
export class TournamentsService extends CommonService<Tournament> {
  constructor(
    private poolsService: PoolsService,
    private teamsService: TeamsService,
  ) {
    super(Tournament);
  }

  async delete(id: number): Promise<boolean> {
    try {
      await this.poolsService.destroyByCondition({
        where: { tournamentId: id },
      });

      await TeamTournament.destroy({
        where: { tournamentId: id },
      });

      const result = await this.model.destroy({
        where: { id } as WhereOptions,
      });
      return result > 0;
    } catch (e) {
      throw new Error(e);
    }
  }

  async getPossibleTeamsForTournament(id: number) {
    const tournament = await this.findOne({
      where: { id },
      include: [
        Team,
        {
          model: TournamentGroup,
          include: [Team],
        },
      ],
    });

    const allTeams = tournament.tournamentGroup.teams.map((team) => team.id);
    const existingTeams = tournament.teams.map((team) => team.id);

    return await this.teamsService.findAll({
      where: {
        id: { [Op.notIn]: existingTeams, [Op.in]: allTeams },
      },
    });
  }
}

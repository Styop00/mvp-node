import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { BlockedPeriod } from './blocked-periods.model';
import CreateBlockedPeriodDto from './dto/input/create-blocked_period.input.dto';
import { BlockedPeriodTournamentGroup } from './blocked-periods-tournament-groups.module';
import UpdateBlockedPeriodDto from './dto/input/update-blocked_period.input.dto';
import { Op } from 'sequelize';
import { TournamentGroup } from '../tournament-group/tournament-group.model';

@Injectable()
export class BlockedPeriodsService extends CommonService<BlockedPeriod> {
  constructor() {
    super(BlockedPeriod);
  }

  async create(
    createBlockedPeriodDto: CreateBlockedPeriodDto,
  ): Promise<BlockedPeriod> {
    const { groups, ...data } = createBlockedPeriodDto;
    const period = await this.model.create(data);

    if (!data.blockAll) {
      await this.attachToGroups(period.id, groups);
    }
    return period;
  }

  async updatePeriod(
    id: number,
    updateBlockedPeriodDto: UpdateBlockedPeriodDto,
  ): Promise<boolean> {
    const { groups, ...data } = updateBlockedPeriodDto;
    const period = await this.findOne({
      where: { id: id },
      include: [TournamentGroup],
    });

    await period.update(data);

    if (!data.blockAll) {
      const existingGroups = period.tournamentGroups
        .filter((group) => groups.includes(group.id))
        .map((group) => group.id);

      await BlockedPeriodTournamentGroup.destroy({
        where: {
          blockedPeriodId: id,
          tournamentGroupId: { [Op.notIn]: groups },
        },
      });

      await this.attachToGroups(
        id,
        groups.filter((group) => !existingGroups.includes(group)),
      );
    } else {
      await BlockedPeriodTournamentGroup.destroy({
        where: {
          blockedPeriodId: id,
        },
      });
    }
    return true;
  }

  async attachToGroups(id: number, groups: number[]) {
    const data = groups.map((group) => {
      return {
        blockedPeriodId: id,
        tournamentGroupId: group,
      };
    });

    return await BlockedPeriodTournamentGroup.bulkCreate(data);
  }
}

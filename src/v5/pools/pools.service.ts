import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { Pool } from './pools.model';
import { CreatePoolDto } from './dto/input/create-pool.dto';
import { FindOptions, Op } from 'sequelize';

@Injectable()
export class PoolsService extends CommonService<Pool> {
  constructor() {
    super(Pool);
  }

  async createMany(data: Array<CreatePoolDto>) {
    return await this.model.bulkCreate(
      data.map((pool) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { id, ...poolData } = pool;
        return poolData;
      }),
    );
  }

  async createOrUpdate(tournamentId: number, data: Array<CreatePoolDto>) {
    const existingPoolIds = data.filter((pool) => !!pool.id);

    const newData = data
      .filter((pool) => !pool.id)
      .map((pool) => {
        const dto = new CreatePoolDto();
        dto.id = pool.id;
        dto.name = pool.name;
        dto.tournamentId = pool.tournamentId;
        dto.deleted = pool.deleted;
        dto.gamesBetween = pool.gamesBetween;
        dto.teamsCount = pool.teamsCount;
        return dto;
      });

    await this.model.destroy({
      where: {
        tournamentId: tournamentId,
        id: { [Op.notIn]: existingPoolIds.map((pool) => pool.id) },
      },
    });

    await this.createMany(newData);

    for (const pool of existingPoolIds) {
      const { id, ...poolData } = pool;
      await this.update(id, poolData);
    }

    return await this.findAll({ where: { tournamentId: tournamentId } });
  }

  async destroyByCondition(conditions: FindOptions<Pool>) {
    await this.model.destroy(conditions);
  }
}

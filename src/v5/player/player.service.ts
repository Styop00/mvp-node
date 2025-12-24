import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CommonService } from 'libs/common/common-service';
import { Order, WhereOptions } from 'sequelize';
import { Player } from './player.model';

@Injectable()
export class PlayerService extends CommonService<Player> {
  constructor(
    @InjectModel(Player)
    private playerRepository: typeof Player,
  ) {
    super(Player);
  }

  async findAll(
    orderBy: string = 'id',
    orderDirection: 'asc' | 'desc' = 'asc',
  ): Promise<Player[]> {
    const order: Order = [[orderBy, orderDirection]];

    return await this.playerRepository.findAll({
      order,
    });
  }

  async updateByCondition(condition: WhereOptions<Player>, data: any) {
    return await this.model.update(data, {
      where: condition,
    });
  }
}

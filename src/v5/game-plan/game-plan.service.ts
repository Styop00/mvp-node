import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CommonService } from 'libs/common/common-service';
import { Order } from 'sequelize';
import { GamePlan } from './game-plan.model';

@Injectable()
export class GamePlanService extends CommonService<GamePlan> {
  constructor(
    @InjectModel(GamePlan)
    private gamePlanRepository: typeof GamePlan,
  ) {
    super(GamePlan);
  }

  async findAll(
    orderBy: string = 'id',
    orderDirection: 'asc' | 'desc' = 'asc',
  ): Promise<GamePlan[]> {
    const order: Order = [[orderBy, orderDirection]];

    return await this.gamePlanRepository.findAll({
      order,
    });
  }
}

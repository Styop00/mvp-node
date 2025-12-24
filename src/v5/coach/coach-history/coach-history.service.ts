import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CommonService } from 'libs/common/common-service';
import { Order } from 'sequelize';
import { CoachHistory } from './coach-history.model';

@Injectable()
export class CoachHistoryService extends CommonService<CoachHistory> {
  constructor(
    @InjectModel(CoachHistory)
    private coachHistoryRepository: typeof CoachHistory,
  ) {
    super(CoachHistory);
  }

  async findAll(
    orderBy: string = 'id',
    orderDirection: 'asc' | 'desc' = 'asc',
  ): Promise<CoachHistory[]> {
    const order: Order = [[orderBy, orderDirection]];

    return await this.coachHistoryRepository.findAll({
      order,
    });
  }
}

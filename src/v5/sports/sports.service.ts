import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Sport } from './sports.model';
import { CommonService } from 'libs/common/common-service';
import { Order } from 'sequelize';

@Injectable()
export class SportsService extends CommonService<Sport> {
  constructor(@InjectModel(Sport) private sportRepository: typeof Sport) {
    super(Sport);
  }

  async findAll(
    orderBy: string = 'id',
    orderDirection: 'asc' | 'desc' = 'asc',
  ): Promise<Sport[]> {
    const order: Order = [[orderBy, orderDirection]];

    return await this.sportRepository.findAll({
      order,
    });
  }
}

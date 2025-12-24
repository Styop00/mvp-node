import { Injectable } from '@nestjs/common';
import { CommonService } from 'libs/common/common-service';
import { Organizer } from './organizers.model';
import { InjectModel } from '@nestjs/sequelize';
import { Order } from 'sequelize';

@Injectable()
export class OrganizersService extends CommonService<Organizer> {
  constructor(
    @InjectModel(Organizer) private organizerRepository: typeof Organizer,
  ) {
    super(Organizer);
  }

  async findAll(
    orderBy: string = 'id',
    orderDirection: 'asc' | 'desc' = 'asc',
  ): Promise<Organizer[]> {
    const order: Order = [[orderBy, orderDirection]];

    return await this.organizerRepository.findAll({
      order,
    });
  }
}

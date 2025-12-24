import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CoachLicense } from './coach-license.model';
import { CommonService } from 'libs/common/common-service';
import { Order } from 'sequelize';

@Injectable()
export class CoachLicenseService extends CommonService<CoachLicense> {
  constructor(
    @InjectModel(CoachLicense)
    private coachLicenseRepository: typeof CoachLicense,
  ) {
    super(CoachLicense);
  }

  async findAll(
    orderBy: string = 'id',
    orderDirection: 'asc' | 'desc' = 'asc',
  ): Promise<CoachLicense[]> {
    const order: Order = [[orderBy, orderDirection]];

    return await this.coachLicenseRepository.findAll({
      order,
    });
  }
}

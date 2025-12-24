import { Injectable } from '@nestjs/common';
import { CommonService } from 'libs/common/common-service';
import { PlayerLicense } from './player-license.model';
import { Order, WhereOptions } from 'sequelize';
import { InjectModel } from '@nestjs/sequelize';
import { Club } from 'src/v5/clubs/clubs.model';

@Injectable()
export class PlayerLicenseService extends CommonService<PlayerLicense> {
  constructor(
    @InjectModel(PlayerLicense)
    private playerLicenseRepository: typeof PlayerLicense,
  ) {
    super(PlayerLicense);
  }

  async findAll(
    orderBy: string = 'id',
    orderDirection: 'asc' | 'desc' = 'asc',
  ): Promise<PlayerLicense[]> {
    const order: Order = [[orderBy, orderDirection]];

    return await this.playerLicenseRepository.findAll({
      order,
      include: [Club],
    });
  }

  async updateByCondition(condition: WhereOptions<PlayerLicense>, data: any) {
    return await this.model.update(data, {
      where: condition,
    });
  }
}

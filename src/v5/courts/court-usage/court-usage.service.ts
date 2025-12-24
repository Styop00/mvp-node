import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CourtUsage } from './court-usage.model';
import { CommonService } from 'libs/common/common-service';

@Injectable()
export class CourtUsageService extends CommonService<CourtUsage> {
  constructor(
    @InjectModel(CourtUsage) private courtUsageRepository: typeof CourtUsage,
  ) {
    super(CourtUsage);
  }
}

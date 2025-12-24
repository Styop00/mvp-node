import { Injectable } from '@nestjs/common';
import { CommonService } from 'libs/common/common-service';
import { SeasonSport } from './season-sport.model';

@Injectable()
export class SeasonSportService extends CommonService<SeasonSport> {
  constructor() {
    super(SeasonSport);
  }
}

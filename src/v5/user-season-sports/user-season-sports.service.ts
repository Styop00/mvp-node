import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { UserSeasonSport } from './user-season-sports.model';

@Injectable()
export class UserSeasonSportsService extends CommonService<UserSeasonSport> {
  constructor() {
    super(UserSeasonSport);
  }
}

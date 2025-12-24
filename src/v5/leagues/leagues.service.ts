import { Injectable } from '@nestjs/common';
import { League } from './leagues.model';
import { CommonService } from '../../../libs/common/common-service';

@Injectable()
export class LeaguesService extends CommonService<League> {
  constructor() {
    super(League);
  }
}

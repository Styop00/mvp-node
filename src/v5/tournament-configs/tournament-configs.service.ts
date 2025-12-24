import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { TournamentConfig } from './tournament-configs.model';

@Injectable()
export class TournamentConfigsService extends CommonService<TournamentConfig> {
  constructor() {
    super(TournamentConfig);
  }
}

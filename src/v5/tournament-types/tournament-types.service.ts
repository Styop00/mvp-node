import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { TournamentType } from './tournament-types.model';

@Injectable()
export class TournamentTypesService extends CommonService<TournamentType> {
  constructor() {
    super(TournamentType);
  }
}

import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { TournamentRegistrationType } from './tournament-registration-types.model';

@Injectable()
export class TournamentRegistrationTypesService extends CommonService<TournamentRegistrationType> {
  constructor() {
    super(TournamentRegistrationType);
  }
}

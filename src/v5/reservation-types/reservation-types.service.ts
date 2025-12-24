import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { ReservationType } from './reservation-types.model';

@Injectable()
export class ReservationTypesService extends CommonService<ReservationType> {
  constructor() {
    super(ReservationType);
  }
}

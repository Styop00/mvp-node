import { BadRequestException, Injectable } from '@nestjs/common';
import { CommonService } from 'libs/common/common-service';
import { System } from './system.model';

@Injectable()
export class SystemService extends CommonService<System> {
  constructor() {
    super(System);
  }
}

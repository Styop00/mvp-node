import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { Region } from './regions.model';

@Injectable()
export class RegionsService extends CommonService<Region> {
  constructor() {
    super(Region);
  }
}

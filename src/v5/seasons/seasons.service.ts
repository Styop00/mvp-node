import { BadRequestException, Injectable } from '@nestjs/common';
import { CommonService } from 'libs/common/common-service';
import { Season } from './seasons.model';
import { CreateSeasonDto } from './dto/input/create-season.dto';

@Injectable()
export class SeasonsService extends CommonService<Season> {
  constructor() {
    super(Season);
  }
}

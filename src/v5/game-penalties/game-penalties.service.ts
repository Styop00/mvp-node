import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { GamePenalty } from './game-penalties.model';

@Injectable()
export class GamePenaltiesService extends CommonService<GamePenalty> {
  constructor() {
    super(GamePenalty);
  }
}

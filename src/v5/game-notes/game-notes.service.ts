import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { GameNote } from './game-notes.model';

@Injectable()
export class GameNotesService extends CommonService<GameNote> {
  constructor() {
    super(GameNote);
  }
}

import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { TournamentStructure } from './tournament-structures.model';

@Injectable()
export class TournamentStructuresService extends CommonService<TournamentStructure> {
  constructor() {
    super(TournamentStructure);
  }
}

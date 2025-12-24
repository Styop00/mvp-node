import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { TournamentProgram } from './tournament-programs.model';

@Injectable()
export class TournamentProgramsService extends CommonService<TournamentProgram> {
  constructor() {
    super(TournamentProgram);
  }
}

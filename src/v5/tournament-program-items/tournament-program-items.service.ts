import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { TournamentProgramItem } from './tournament-program-items.model';
import { InjectModel } from '@nestjs/sequelize';

@Injectable()
export class TournamentProgramItemsService extends CommonService<TournamentProgramItem> {
  constructor(
    @InjectModel(TournamentProgramItem)
    private tournamentProgramItemRepository: typeof TournamentProgramItem,
  ) {
    super(TournamentProgramItem);
  }
}

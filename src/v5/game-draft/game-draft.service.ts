import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { GameDraft } from './game-draft.model';
import { InjectModel } from '@nestjs/sequelize';
import { CreateGameDraftDto } from './dto/input/create-game-draft.dto';

@Injectable()
export class GameDraftService extends CommonService<GameDraft> {
  constructor(
    @InjectModel(GameDraft) private gameDraftRepository: typeof GameDraft,
  ) {
    super(GameDraft);
  }

  async deleteByCondition(condition: any) {
    return await this.model.destroy({
      where: condition,
    });
  }

  async createMany(data: CreateGameDraftDto[]) {
    return await this.model.bulkCreate(data);
  }
}

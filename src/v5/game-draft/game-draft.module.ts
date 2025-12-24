import { Module } from '@nestjs/common';
import { GameDraftService } from './game-draft.service';
import { GameDraftController } from './game-draft.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { GameDraft } from './game-draft.model';

@Module({
  providers: [GameDraftService],
  controllers: [GameDraftController],
  imports: [SequelizeModule.forFeature([GameDraft])],
  exports: [GameDraftService],
})
export class GameDraftModule {}

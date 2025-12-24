import { Module } from '@nestjs/common';
import { GameNotesController } from './game-notes.controller';
import { GameNotesService } from './game-notes.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { GameNote } from './game-notes.model';

@Module({
  controllers: [GameNotesController],
  providers: [GameNotesService],
  imports: [SequelizeModule.forFeature([GameNote])],
  exports: [GameNotesService],
})
export class GameNotesModule {}

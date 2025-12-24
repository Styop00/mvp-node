import { Module } from '@nestjs/common';
import { GamePenaltiesController } from './game-penalties.controller';
import { GamePenaltiesService } from './game-penalties.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { GamePenalty } from './game-penalties.model';

@Module({
  controllers: [GamePenaltiesController],
  providers: [GamePenaltiesService],
  imports: [SequelizeModule.forFeature([GamePenalty])],
  exports: [GamePenaltiesService],
})
export class GamePenaltiesModule {}

import { Module } from '@nestjs/common';
import { RoundsService } from './rounds.service';
import { RoundsController } from './rounds.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Round } from './rounds.model';

@Module({
  providers: [RoundsService],
  controllers: [RoundsController],
  imports: [SequelizeModule.forFeature([Round])],
  exports: [RoundsService],
})
export class RoundsModule {}

import { Module } from '@nestjs/common';
import { TournamentConfigsController } from './tournament-configs.controller';
import { TournamentConfigsService } from './tournament-configs.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { TournamentConfig } from './tournament-configs.model';

@Module({
  controllers: [TournamentConfigsController],
  providers: [TournamentConfigsService],
  imports: [SequelizeModule.forFeature([TournamentConfig])],
  exports: [TournamentConfigsService],
})
export class TournamentConfigsModule {}

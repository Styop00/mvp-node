import { Module } from '@nestjs/common';
import { TournamentTypesService } from './tournament-types.service';
import { TournamentTypesController } from './tournament-types.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { TournamentType } from './tournament-types.model';

@Module({
  providers: [TournamentTypesService],
  controllers: [TournamentTypesController],
  imports: [SequelizeModule.forFeature([TournamentType])],
})
export class TournamentTypesModule {}

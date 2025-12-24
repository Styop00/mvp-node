import { Module } from '@nestjs/common';
import { TournamentRegistrationTypesService } from './tournament-registration-types.service';
import { TournamentRegistrationTypesController } from './tournament-registration-types.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { TournamentRegistrationType } from './tournament-registration-types.model';

@Module({
  providers: [TournamentRegistrationTypesService],
  controllers: [TournamentRegistrationTypesController],
  imports: [SequelizeModule.forFeature([TournamentRegistrationType])],
})
export class TournamentRegistrationTypesModule {}

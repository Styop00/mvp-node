import { Module } from '@nestjs/common';
import { RegistrationController } from './registration.controller';
import { RegistrationService } from './registration.service';
import { Registration } from './registration.model';
import { SequelizeModule } from '@nestjs/sequelize';
import { TournamentGroup } from '../../tournament-group/tournament-group.model';

@Module({
  controllers: [RegistrationController],
  providers: [RegistrationService],
  imports: [SequelizeModule.forFeature([Registration, TournamentGroup])],
})
export class RegistrationModule {}

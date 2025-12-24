import { forwardRef, Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Coach } from './coach.model';
import { CoachService } from './coach.service';
import { CoachController } from './coach.controller';
import { UsersModule } from '../users/users.module';
import { PersonModule } from '../person/person.module';
import { TournamentGroupModule } from '../tournament-group/tournament-group.module';
import { UserRoles } from '../roles/user-roles.module';
import { TeamsModule } from '../teams/teams.module';
import { CoachLicenseModule } from './coach-license/coach-license.module';
import { MailModule } from 'libs/mail/mail.module';

@Module({
  providers: [CoachService],
  controllers: [CoachController],
  imports: [
    SequelizeModule.forFeature([Coach, UserRoles]),
    UsersModule,
    forwardRef(() => PersonModule),
    forwardRef(() => TournamentGroupModule),
    TeamsModule,
    CoachLicenseModule,
    MailModule,
  ],
  exports: [CoachService],
})
export class CoachModule {}

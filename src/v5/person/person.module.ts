import { UsersModule } from './../users/users.module';
import { Module, forwardRef } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Person } from './person.model';
import { PersonController } from './person.controller';
import { PersonService } from './person.service';
import { UserRoles } from '../roles/user-roles.module';
import { CoachModule } from '../coach/coach.module';
import { PlayerModule } from '../player/player.module';
import { SeasonsModule } from '../seasons/seasons.module';
import { SystemModule } from '../system/system.module';
import { PlayerLicenseModule } from '../player/player-license/player-license.module';

@Module({
  providers: [PersonService],
  controllers: [PersonController],
  imports: [
    SequelizeModule.forFeature([Person, UserRoles]),
    UsersModule,
    forwardRef(() => CoachModule),
    PlayerModule,
    SeasonsModule,
    SystemModule,
    PlayerLicenseModule,
  ],
  exports: [PersonService],
})
export class PersonModule {}

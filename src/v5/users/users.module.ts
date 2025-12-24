import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './users.model';
import { Role } from '../roles/roles.model';
import { UserRoles } from '../roles/user-roles.module';
import { MailModule } from 'libs/mail/mail.module';
import { JwtModule } from '@nestjs/jwt';
import { UsersModuleOld } from 'src/old/users/users.module';
import { UserSeasonSportsModule } from '../user-season-sports/user-season-sports.module';
import { SeasonSport } from '../sports/season-sport/season-sport.model';
import { SeasonSportModule } from '../sports/season-sport/season-sport.module';
import { Coach } from '../coach/coach.model';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  imports: [
    SequelizeModule.forFeature([User, Role, UserRoles, SeasonSport, Coach]),
    SeasonSportModule,
    MailModule,
    UserSeasonSportsModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET_KEY || 'SECRET',
      signOptions: {
        expiresIn: '24h',
      },
    }),
    UsersModuleOld,
  ],
  exports: [UsersService],
})
export class UsersModule {}

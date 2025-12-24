import { Module } from '@nestjs/common';
import { RolesService } from './roles.service';
import { RolesController } from './roles.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Role } from './roles.model';
import { User } from '../users/users.model';
import { UserRoles } from './user-roles.module';
import { UsersModule } from '../users/users.module';
import { PersonModule } from '../person/person.module';
import { MessagesModule } from '../messages/messages.module';
import { TeamsModule } from '../teams/teams.module';
import { ClubsModule } from '../clubs/clubs.module';

@Module({
  providers: [RolesService],
  controllers: [RolesController],
  imports: [
    SequelizeModule.forFeature([Role, User, UserRoles]),
    UsersModule,
    PersonModule,
    MessagesModule,
    TeamsModule,
    ClubsModule,
  ],
  exports: [RolesService],
})
export class RolesModule {}

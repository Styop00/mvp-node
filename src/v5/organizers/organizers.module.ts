import { Module } from '@nestjs/common';
import { OrganizersService } from './organizers.service';
import { OrganizersController } from './organizers.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Organizer } from './organizers.model';

@Module({
  providers: [OrganizersService],
  controllers: [OrganizersController],
  imports: [SequelizeModule.forFeature([Organizer])],
})
export class OrganizersModule {}

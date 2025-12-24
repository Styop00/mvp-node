import { Module } from '@nestjs/common';
import { RegionsController } from './regions.controller';
import { RegionsService } from './regions.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Region } from './regions.model';

@Module({
  controllers: [RegionsController],
  providers: [RegionsService],
  imports: [SequelizeModule.forFeature([Region])],
})
export class RegionsModule {}

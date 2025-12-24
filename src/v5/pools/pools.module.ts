import { Module } from '@nestjs/common';
import { PoolsService } from './pools.service';
import { PoolsController } from './pools.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Pool } from './pools.model';

@Module({
  providers: [PoolsService],
  controllers: [PoolsController],
  imports: [SequelizeModule.forFeature([Pool])],
  exports: [PoolsService],
})
export class PoolsModule {}

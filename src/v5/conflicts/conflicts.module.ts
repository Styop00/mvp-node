import { Module } from '@nestjs/common';
import { ConflictsService } from './conflicts.service';
import { ConflictsController } from './conflicts.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Conflict } from './conflicts.model';

@Module({
  providers: [ConflictsService],
  controllers: [ConflictsController],
  imports: [SequelizeModule.forFeature([Conflict])],
  exports: [ConflictsService],
})
export class ConflictsModule {}

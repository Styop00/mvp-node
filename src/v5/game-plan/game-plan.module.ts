import { Module, forwardRef } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { GamePlanController } from './game-plan.controller';
import { GamePlanService } from './game-plan.service';
import { GamePlan } from './game-plan.model';

@Module({
  providers: [GamePlanService],
  controllers: [GamePlanController],
  imports: [SequelizeModule.forFeature([GamePlan])],
  exports: [GamePlanService],
})
export class GamePlanModule {}

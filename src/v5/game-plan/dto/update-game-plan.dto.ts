import { PartialType } from '@nestjs/mapped-types';
import { CreateGamePlanDto } from './create-game-plan.dto';

export class UpdateGamePlanDto extends PartialType(CreateGamePlanDto) {}

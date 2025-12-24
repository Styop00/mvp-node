import { PartialType } from '@nestjs/mapped-types';
import { CreateGamePenaltyDto } from './create-game-penalty.dto';

export class UpdateGamePenaltyDto extends PartialType(CreateGamePenaltyDto) {}

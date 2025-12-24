import { PartialType } from '@nestjs/mapped-types';
import { CreateTournamentTypeDto } from './create-tournament-type.dto';

export class UpdateTournamentTypeDto extends PartialType(
  CreateTournamentTypeDto,
) {}

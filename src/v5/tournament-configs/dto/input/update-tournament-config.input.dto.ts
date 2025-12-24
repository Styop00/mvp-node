import { PartialType } from '@nestjs/mapped-types';
import { CreateTournamentConfigDto } from './create-tournament-config.input.dto';

export class UpdateTournamentConfigDto extends PartialType(
  CreateTournamentConfigDto,
) {}

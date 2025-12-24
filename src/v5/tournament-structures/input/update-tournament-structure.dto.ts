import { PartialType } from '@nestjs/mapped-types';
import { CreateTournamentStructureDto } from './create-tournament-structure.dto';

export class UpdateTournamentStructureDto extends PartialType(
  CreateTournamentStructureDto,
) {}

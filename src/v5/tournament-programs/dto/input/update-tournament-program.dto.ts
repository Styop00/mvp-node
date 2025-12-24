import { PartialType } from '@nestjs/mapped-types';
import { CreateTournamentProgramDto } from './create-tournament-program.dto';

export class UpdateTournamentProgramDto extends PartialType(
  CreateTournamentProgramDto,
) {}

import { PartialType } from '@nestjs/mapped-types';
import { CreateTournamentRegistrationTypeDto } from './create-tournament-registration-type.dto';

export class UpdateTournamentRegistrationTypeDto extends PartialType(
  CreateTournamentRegistrationTypeDto,
) {}

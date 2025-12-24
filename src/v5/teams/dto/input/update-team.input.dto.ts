import { PartialType } from '@nestjs/mapped-types';
import { CreateTeamDto } from './create-team.input.dto';

export class UpdateTeamDto extends PartialType(CreateTeamDto) {}

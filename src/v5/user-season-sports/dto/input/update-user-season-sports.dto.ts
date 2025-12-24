import { PartialType } from '@nestjs/mapped-types';
import { CreateUserSeasonSportsDto } from './create-user-season-sports.dto';

export class UpdateUserSeasonSportsDto extends PartialType(
  CreateUserSeasonSportsDto,
) {}

import { PartialType } from '@nestjs/mapped-types';
import { CreateSeasonSportDto } from './create-season-sport.dto';

export class UpdateSeasonSportDto extends PartialType(CreateSeasonSportDto) {}

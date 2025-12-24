import { PartialType } from '@nestjs/mapped-types';
import { CreateCoachEducationDto } from './create-coach-education.dto';

export class UpdateCoachEducationDto extends PartialType(CreateCoachEducationDto) {}

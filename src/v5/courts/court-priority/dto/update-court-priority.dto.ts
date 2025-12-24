import { CreateCourtPriorityDto } from './create-court-priority.dto';
import { PartialType } from '@nestjs/mapped-types';

export class UpdateCourtPriorityDto extends PartialType(
  CreateCourtPriorityDto,
) {}

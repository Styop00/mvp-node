import { PartialType } from '@nestjs/mapped-types';
import { CreateCoachHistoryDto } from './create-coach-history.dto';

export class UpdateCoachHistoryDto extends PartialType(CreateCoachHistoryDto) {}

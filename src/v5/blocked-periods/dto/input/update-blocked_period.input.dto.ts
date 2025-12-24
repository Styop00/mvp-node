import { PartialType } from '@nestjs/mapped-types';
import CreateBlockedPeriodDto from './create-blocked_period.input.dto';

export default class UpdateBlockedPeriodDto extends PartialType(
  CreateBlockedPeriodDto,
) {}

import { PartialType } from '@nestjs/mapped-types';
import CreateTimeSlotDto from './create-time_slot.input.dto';

export default class UpdateTimeSlotDto extends PartialType(CreateTimeSlotDto) {}

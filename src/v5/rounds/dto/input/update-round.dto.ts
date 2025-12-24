import { PartialType } from '@nestjs/mapped-types';
import RecreateRoundDto from './recreate-round.dto';

export class UpdateRoundDto extends PartialType(RecreateRoundDto) {}

import { PartialType } from '@nestjs/mapped-types';
import { CreateLeagueDto } from './create-leagues.dto';

export class UpdateLeaguesDto extends PartialType(CreateLeagueDto) {}

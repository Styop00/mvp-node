import { PartialType } from '@nestjs/mapped-types';
import { CreatePlayerLicenseDto } from './create-player-license.dto';

export class UpdatePlayerLicenseDto extends PartialType(
  CreatePlayerLicenseDto,
) {}

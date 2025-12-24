import { PartialType } from '@nestjs/mapped-types';
import { CreateCoachLicenseDto } from './create-coach-license.dto';

export class UpdateCoachLicenseDto extends PartialType(CreateCoachLicenseDto) {}

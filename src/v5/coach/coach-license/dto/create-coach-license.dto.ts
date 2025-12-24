import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsBoolean,
  IsNumber,
  IsOptional,
} from 'class-validator';

export class CreateCoachLicenseDto {
  @ApiProperty({
    example: 1,
    description: 'ID for the coach license type',
    required: true,
  })
  @IsOptional()
  @IsNumber()
  readonly coachLicenseTypeId: number;

  @ApiProperty({
    example: '2024-09-30',
    description: 'Start date of the coach license in YYYY-MM-DD format',
    required: true,
  })
  @IsOptional()
  @IsString()
  readonly start: string;

  @ApiProperty({
    example: '2025-09-30',
    description: 'End date of the coach license in YYYY-MM-DD format',
    required: true,
  })
  @IsOptional()
  @IsString()
  readonly end: string;

  @ApiProperty({
    example: false,
    description: 'Indicates if the coach license is deleted',
    required: true,
  })
  @IsOptional()
  @IsBoolean()
  readonly deleted: boolean;

  @ApiProperty({
    example: 123,
    description: 'Unique ID of the coach',
    required: true,
  })
  @IsOptional()
  @IsNumber()
  readonly coachId: number;
}

import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CoachInfoDto {
  @ApiProperty({
    example: 'Level 1',
    description: 'The coaching level or certification level',
  })
  @IsString()
  @IsOptional()
  readonly level: string;

  @ApiProperty({
    example: '2024-01-01',
    description: 'The start date of the coach license',
  })
  @IsOptional()
  @IsString()
  readonly start: string;

  @ApiProperty({
    example: '2025-01-01',
    description: 'The end date of the coach license',
    type: String,
  })
  @IsOptional()
  @IsString()
  readonly end: string;

  @ApiProperty({
    example: '2024-01-01',
    description: 'The start date of the coach license',
  })
  @IsOptional()
  @IsString()
  readonly startm: string;
  @ApiProperty({
    example: '2025-01-01',
    description: 'The end date of the coach license',
  })
  @IsString()
  readonly endm: string;

  @ApiProperty({
    example: '2024-01-01',
    description: 'The start date of the coach license',
  })
  @IsOptional()
  @IsString()
  readonly startb: string;

  @ApiProperty({
    example: '2025-01-01',
    description: 'The end date of the coach license',
  })
  @IsOptional()
  @IsString()
  readonly endb: string;

  @ApiProperty({
    example: '2024-01-01',
    description: 'The start date of the coach license',
  })
  @IsOptional()
  @IsString()
  readonly startt: string;

  @ApiProperty({
    example: '2025-01-01',
    description: 'The end date of the coach license',
  })
  @IsOptional()
  @IsString()
  readonly endt: string;

  @ApiProperty({
    example: 105587,
    description: 'Coach license number',
  })
  @IsOptional()
  @IsString()
  readonly children: string;

  @ApiProperty({
    example: 1,
    description: 'Coach Id',
  })
  @IsNumber()
  readonly coachId: number;
}

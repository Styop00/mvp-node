import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateCoachEducationDto {
  @ApiProperty({
    example: 1,
    description: 'The name of the module',
    required: true,
  })
  @IsOptional()
  @IsNumber()
  readonly educationId?: number;

  @ApiProperty({
    example: 'Module 1',
    description: 'The name of the module',
    required: true,
  })
  @IsOptional()
  @IsString()
  readonly module?: string;

  @ApiProperty({
    example: '2023-10-01',
    description: 'The date of the coach license',
    required: false,
  })
  @IsOptional()
  @IsString()
  readonly date?: string;

  @ApiProperty({
    example: 'Completed successfully',
    description: 'Comment or feedback for the module',
    required: false,
  })
  @IsOptional()
  @IsString()
  readonly comment?: string;

  @ApiProperty({
    example: 8,
    description: 'Number of hours for the module',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  readonly hours?: number;

  @ApiProperty({
    example: 123,
    description: 'Unique identifier of the coach',
    required: true,
  })
  @IsOptional()
  @IsNumber()
  readonly coachId: number;

  @ApiProperty({
    example: 5,
    description: 'MVP rating of the coach',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  readonly mvp?: number;

  @ApiProperty({
    example: false,
    description: 'Flag to indicate if the record is deleted',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  readonly deleted?: boolean;

  @ApiProperty({
    example: 20,
    description: 'Season Sport Id',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  readonly seasonSportId: number;

  @ApiProperty({
    example: "[name: 'John', email: 'test@test.com'",
    description: 'Names and Emails of coaches',
    required: false,
  })
  @IsOptional()
  readonly coaches: [];

  @ApiProperty({
    example: false,
    description: 'Flag to indicate license type',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  readonly licenseM?: boolean;

  @ApiProperty({
    example: false,
    description: 'Flag to indicate license type',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  readonly licenseB?: boolean;

  @ApiProperty({
    example: false,
    description: 'Flag to indicate license type',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  readonly licenseT?: boolean;
}

import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsDate,
  IsNumber,
  IsOptional,
  IsString
} from "class-validator";

export default class CreateBlockedPeriodDto {
  @ApiProperty({
    example: '2024-01-01',
    description: 'Blocked period start date',
  })
  @IsDate()
  @IsOptional()
  startDate: Date;

  @ApiProperty({
    example: '2024-01-02',
    description: 'Blocked period end date',
  })
  @IsDate()
  @IsOptional()
  endDate: Date;

  @ApiProperty({
    example: 19,
    description: 'Season sport id',
  })
  @IsNumber()
  @IsOptional()
  seasonSportId: number;

  @ApiProperty({
    example: true,
    description: 'Is blocked period deleted',
  })
  @IsBoolean()
  @IsOptional()
  isDeleted: boolean;

  @ApiProperty({
    example: false,
    description: 'Block for all tournaments',
  })
  @IsBoolean()
  @IsOptional()
  blockAll: boolean;

  @ApiProperty({
    example: 'Some title',
    description: 'Blocked period title',
  })
  @IsString()
  @IsOptional()
  title: string;

  @ApiProperty({
    example: 'Some description',
    description: 'Blocked period description',
  })
  @IsString()
  @IsOptional()
  description: string;

  @ApiProperty({
    example: [1, 2, 3],
    description: 'Tournament group ids',
  })
  @IsArray()
  @IsOptional()
  groups: number[];
}

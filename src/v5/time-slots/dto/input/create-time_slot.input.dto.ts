import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDate,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export default class CreateTimeSlotDto {
  @ApiProperty({
    example: '2024-01-01',
    description: 'Time slot date',
  })
  @IsDate()
  @IsOptional()
  date: Date;

  @ApiProperty({
    example: '2024-01-01',
    description: 'Last date that others can make reservation',
  })
  @IsDate()
  @IsOptional()
  expiration: Date;

  @ApiProperty({
    example: '10:00:00',
    description: 'Time slot start time',
  })
  @IsString()
  @IsOptional()
  startTime: string;

  @ApiProperty({
    example: '19:00:00',
    description: 'Time slot end time',
  })
  @IsString()
  @IsOptional()
  endTime: string;

  @ApiProperty({
    example: 1,
    description: 'Court id',
  })
  @IsNumber()
  @IsOptional()
  courtId: number;

  @ApiProperty({
    example: 1,
    description: 'Club id',
  })
  @IsNumber()
  @IsOptional()
  clubId: number;

  @ApiProperty({
    example: 19,
    description: 'Season sport id',
  })
  @IsNumber()
  @IsOptional()
  seasonSportId: number;

  @ApiProperty({
    example: true,
    description: 'Is time slot deleted',
  })
  @IsBoolean()
  @IsOptional()
  isDeleted: boolean;

  @ApiProperty({
    example: true,
    description: 'Add same time slot for all weeks until the season end',
  })
  @IsBoolean()
  @IsOptional()
  createWeekly: boolean;

  @ApiProperty({
    example: true,
    description:
      'Use date and expiration date difference for calculating all time slots expiration',
  })
  @IsBoolean()
  @IsOptional()
  useDifferent: boolean;
}

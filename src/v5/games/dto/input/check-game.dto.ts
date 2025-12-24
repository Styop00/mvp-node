import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsNumber, IsOptional, IsString } from 'class-validator';

export default class CheckGameDto {
  @ApiProperty({
    example: '2024-01-01',
    description: 'Game date',
    required: false,
  })
  @IsDate()
  @IsOptional()
  date: Date;

  @ApiProperty({
    example: '19:00:00',
    description: 'Game time',
    required: false,
  })
  @IsString()
  @IsOptional()
  time: string;

  @ApiProperty({
    example: 1,
    description: 'Game court id',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  courtId: number;

  @ApiProperty({
    example: 1,
    description: 'Game suggestion id',
    required: false,
  })
  @IsNumber()
  @IsOptional()
  suggestionId: number;
}

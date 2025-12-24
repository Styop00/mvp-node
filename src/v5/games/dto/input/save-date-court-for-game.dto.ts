import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDate,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export default class SaveDateCourtForGame {
  @ApiProperty({
    example: '2024-01-01',
    description: 'Game date',
  })
  @IsDate()
  @IsOptional()
  date: Date;

  @ApiProperty({
    example: '19:00:00',
    description: 'Game time',
  })
  @IsString()
  @IsOptional()
  time: string;

  @ApiProperty({
    example: 1,
    description: 'Game court id',
  })
  @IsNumber()
  @IsOptional()
  courtId: number;

  @ApiProperty({
    example: 1,
    description: 'Suggestion id',
  })
  @IsNumber()
  @IsOptional()
  suggestionId: number;

  @ApiProperty({
    example: 1,
    description: 'Is suggestion accepted or rejected',
  })
  @IsBoolean()
  @IsOptional()
  isAcceptedSuggestion: boolean;
}

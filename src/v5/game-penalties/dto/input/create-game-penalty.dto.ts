import {
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateGamePenaltyDto {
  @ApiProperty({
    example: 1,
    description: 'Game id',
  })
  @IsNumber()
  @IsOptional()
  gameId: number;

  @ApiProperty({
    example: 1,
    description: 'Penalty number (1/2/3/4)',
  })
  @IsNumber()
  @IsOptional()
  number: number;

  @ApiProperty({
    example: 1000,
    description: 'Game penalty value',
  })
  @IsNumber()
  @IsOptional()
  value: number;

  @ApiProperty({
    example: 'home',
    description: 'Penalty side (home/away)',
  })
  @IsString()
  @IsOptional()
  side: string;
}

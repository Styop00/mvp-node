import { IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateGameNoteDto {
  @ApiProperty({
    example: 1,
    description: 'Game id',
  })
  @IsNumber()
  @IsOptional()
  gameId: number;

  @ApiProperty({
    example: 'Test Game Note',
    description: 'Note text',
  })
  @IsString()
  @IsOptional()
  text: string;
}

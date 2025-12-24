import { IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSeasonDto {
  @ApiProperty({
    description: 'Name of the Season',
    example: '2024/2025',
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Organizer ID who organized the season',
    example: 1,
  })
  @IsNumber()
  organizerId: number;
}

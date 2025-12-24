import { IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTournamentTypeDto {
  @ApiProperty({
    description: 'Tournament Type Name',
    example: 'Tournament Structure Name',
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Season Sport Id',
    example: 1,
  })
  @IsNumber()
  seasonSportId: number;
}

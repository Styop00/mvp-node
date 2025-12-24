import { IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTournamentProgramDto {
  @ApiProperty({
    description: 'Tournament program Name',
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

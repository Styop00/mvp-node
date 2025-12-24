import { IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsUnique } from 'libs/decorators/is-uniqe-validator-decorator';
import { SeasonSport } from '../../season-sport.model';

export class CreateSeasonSportDto {
  @ApiProperty({
    description: 'This is season id',
    example: 1,
  })
  @IsUnique(SeasonSport, 'seasonId', { message: 'Season id must be uniqe' })
  @IsNumber()
  seasonId: number;

  @ApiProperty({
    description: 'This is sport id',
    example: 1,
  })
  @IsNumber()
  sportId: number;
}

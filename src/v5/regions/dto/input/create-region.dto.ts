import { IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRegionDto {
  @ApiProperty({
    description: 'Region Name',
    example: 'Region Name',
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

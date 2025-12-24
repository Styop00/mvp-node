import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsDate, IsNumber } from "class-validator";

export default class RecreateRoundDto {
  @ApiProperty({
    description: 'Id of the Tournament',
    example: 1,
  })
  @IsNumber()
  tournamentId: number;

  @ApiProperty({
    description: 'Is Round deleted',
    example: true,
  })
  @IsBoolean()
  deleted: boolean;

  @ApiProperty({
    description: 'Is Force Cross enabled',
    example: true,
  })
  @IsBoolean()
  forceCross: boolean;

  @ApiProperty({
    description: 'Round Start Date',
    example: '2024-09-01',
  })
  @IsDate()
  fromDate: Date;

  @ApiProperty({
    description: 'Round End Date',
    example: '2024-09-07',
  })
  @IsDate()
  toDate: Date;

  @ApiProperty({
    description: 'Round type',
    example: 0,
  })
  @IsNumber()
  type: number;

  @ApiProperty({
    description: 'Round number',
    example: 1,
  })
  @IsNumber()
  number: number;

  @ApiProperty({
    description: 'Round id',
    example: 1,
  })
  @IsNumber()
  id: number;

  @ApiProperty({
    description: 'Week Number',
    example: 37,
  })
  @IsNumber()
  week: number;

  @ApiProperty({
    description: 'Year',
    example: 2024,
  })
  @IsNumber()
  year: number;
}

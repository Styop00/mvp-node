import { IsDate, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRoundDto {
  @ApiProperty({
    description: 'Id of the Tournament',
    example: 1,
  })
  @IsNumber()
  tournamentId: number;

  @ApiProperty({
    description: 'Tournament Start Date',
    example: '2024-09-01',
  })
  @IsDate()
  @IsOptional()
  startDate: Date;

  @ApiProperty({
    description: 'Tournament End Date',
    example: '2025-05-31',
  })
  @IsDate()
  @IsOptional()
  endDate: Date;
}

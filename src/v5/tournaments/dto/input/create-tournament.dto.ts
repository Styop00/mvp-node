import {
  IsString,
  IsNumber,
  IsDate,
  IsOptional,
  IsBoolean,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTournamentDto {
  @ApiProperty({
    description: 'Tournament Name',
    example: 'Tournament Name',
  })
  @IsString()
  alias: string;

  @ApiProperty({
    description: 'Tournament Short Name',
    example: 'TN',
  })
  @IsString()
  shortName: string;

  @ApiProperty({
    description: 'Tournament Region Id',
    example: 1,
  })
  @IsOptional()
  @IsNumber()
  regionId: number;

  @ApiProperty({
    description: 'Tournament Start Date',
    example: '2023-09-05',
  })
  @IsOptional()
  @IsDate()
  startDate: Date;

  @ApiProperty({
    description: 'Tournament End Date',
    example: '2024-05-31',
  })
  @IsOptional()
  @IsDate()
  endDate: Date;

  @ApiProperty({
    description: 'Tournament Pools Count',
    example: 1,
  })
  @IsOptional()
  @IsNumber()
  poolCount: number;

  @ApiProperty({
    description: 'Tournament Standing Groups Count',
    example: 1,
  })
  @IsOptional()
  @IsNumber()
  standingGroupCount: number;

  @ApiProperty({
    description: 'Tournament Cross Pools  Count',
    example: 1,
  })
  @IsOptional()
  @IsNumber()
  crossPoolGameCount: number;

  @ApiProperty({
    description: 'Tournament Cross Standing Group Games Count',
    example: 1,
  })
  @IsOptional()
  @IsNumber()
  crossStandingGroupGameCount: number;

  @ApiProperty({
    description: 'Tournament Round Type',
    example: 1,
  })
  @IsOptional()
  @IsNumber()
  roundType: number;

  @ApiProperty({
    description: 'Tournament Public Information',
    example: 'Some information about tournament group.',
  })
  @IsOptional()
  @IsString()
  information: string;

  @ApiProperty({
    description: 'Tournament Group Id',
    example: 1,
  })
  @IsOptional()
  @IsNumber()
  tournamentGroupId: number;

  @ApiProperty({
    description: 'Tournament Teams Count',
    example: 5,
  })
  @IsOptional()
  @IsNumber()
  teamCount: number;

  @ApiProperty({
    description: 'Is Tournament Deleted',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  deleted: boolean;

  @ApiProperty({
    description: 'Tournament Program Id',
    example: 1,
  })
  @IsOptional()
  @IsNumber()
  tournamentProgramId: number;
}

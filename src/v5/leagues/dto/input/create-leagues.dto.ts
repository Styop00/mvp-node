import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateLeagueDto {
  @ApiProperty({
    description: 'Name of the League',
    example: '2024/25 Danmark',
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'League Start Date',
    example: '2019-09-01',
  })
  @IsString()
  startDate: string;

  @ApiProperty({
    description: 'League End Date',
    example: '2020-05-31',
  })
  @IsString()
  endDate: string;

  @ApiProperty({
    description: 'Club Id',
    example: 1,
  })
  @IsOptional()
  @IsNumber()
  clubId: number;

  @ApiProperty({
    description: 'Is League Deleted',
    example: false,
  })
  @IsOptional()
  @IsBoolean()
  deleted: boolean;

  @ApiProperty({
    description: 'SeasonSportId for League',
    example: 1,
  })
  @IsNumber()
  seasonSportId: number;

  @ApiProperty({
    description: 'Is League Active',
    example: false,
  })
  @IsBoolean()
  isActive: boolean;

  @ApiProperty({
    description: 'League User Id',
    example: null,
  })
  @IsOptional()
  @IsNumber()
  userId: number;

  @ApiProperty({
    description: 'League Organizer Id',
    example: 1,
  })
  @IsOptional()
  @IsNumber()
  organizerId: number;

  @ApiProperty({
    description: 'League Information',
    example: 'Some information about league',
  })
  @IsOptional()
  @IsString()
  information: string;

  @ApiProperty({
    description: 'League Sport Id',
    example: 1,
  })
  @IsOptional()
  @IsNumber()
  sportId: number;
}

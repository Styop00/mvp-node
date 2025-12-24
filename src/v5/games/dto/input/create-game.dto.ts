import {
  IsBoolean,
  IsDate,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateGameDto {
  @ApiProperty({
    example: '2024-01-01',
    description: 'Game date',
    required: true,
  })
  @IsDate()
  @IsOptional()
  date: Date;

  @ApiProperty({
    example: '19:00:00',
    description: 'Game time',
    required: true,
  })
  @IsString()
  @IsOptional()
  time: string;

  @ApiProperty({
    example: 1,
    description: 'Game status id',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  statusId: number;

  @ApiProperty({
    example: 10,
    description: 'Game points home',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  pointsHome: number;

  @ApiProperty({
    example: 5,
    description: 'Game points away',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  pointsAway: number;

  @ApiProperty({
    example: 1,
    description: 'Game court id',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  courtId: number;

  @ApiProperty({
    example: 1,
    description: 'Game winner team id',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  teamIdWinner: number;

  @ApiProperty({
    example: 1,
    description: 'Home team Id',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  teamIdHome: number;

  @ApiProperty({
    example: 2,
    description: 'Guest team id',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  teamIdAway: number;

  @ApiProperty({
    example: 1,
    description: 'Game tournament id',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  tournamentId: number;

  @ApiProperty({
    example: 1,
    description: 'Game pool id',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  poolId: number;

  @ApiProperty({
    example: 1,
    description: 'Game group id',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  groupId: number;

  @ApiProperty({
    example: 2,
    description: 'Game round id',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  roundId: number;

  @ApiProperty({
    example: false,
    description: 'Game is deleted',
    required: true,
  })
  @IsBoolean()
  @IsOptional()
  isDeleted: boolean;

  @ApiProperty({
    example: '2024-01-05',
    description: 'Game last official date',
    required: true,
  })
  @IsDate()
  @IsOptional()
  lastOfficialDate: Date;

  @ApiProperty({
    example: '15:00:00',
    description: 'Game last official time',
    required: true,
  })
  @IsString()
  @IsOptional()
  lastOfficialTime: string;

  @ApiProperty({
    example: 1,
    description: 'Game last official court id',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  lastOfficialCourtId: number;

  @ApiProperty({
    example: 7,
    description: 'Game season_sport id',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  seasonSportId: number;

  @ApiProperty({
    example: '2024-01-05',
    description: 'Game original term date',
    required: true,
  })
  @IsDate()
  @IsOptional()
  originalTermDate: Date;

  @ApiProperty({
    example: false,
    description: 'Game is locked',
    required: true,
  })
  @IsBoolean()
  @IsOptional()
  isLocked: boolean;

  @ApiProperty({
    example: false,
    description: 'Force next update',
    required: true,
  })
  @IsBoolean()
  @IsOptional()
  forceNextUpdate: boolean;

  @ApiProperty({
    example: 1,
    description: 'Game original home team id',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  originalHomeTeamId: number;

  @ApiProperty({
    example: 123,
    description: 'Game organizer club id',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  organizerClubId: number;

  @ApiProperty({
    example: 22222,
    description: 'Game organizer team id',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  organizerTeamId: number;

  @ApiProperty({
    example: 1234,
    description: 'Game pin code',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  pinCode: number;

  @ApiProperty({
    example: 2,
    description: 'Game stats calculated',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  statsCalculated: number;

  @ApiProperty({
    example: 4,
    description: 'Game star rating',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  starRating: number;

  @ApiProperty({
    example: 'test title',
    description: 'Game title prefix',
    required: true,
  })
  @IsString()
  @IsOptional()
  titlePrefix: string;

  @ApiProperty({
    example: 1,
    description: 'Game penalty status id',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  penaltyStatusId: number;

  @ApiProperty({
    example: 10,
    description: 'Game home key',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  homeKey: number;

  @ApiProperty({
    example: 15,
    description: 'Game away key',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  awayKey: number;

  @ApiProperty({
    example: 2,
    description: 'Game draft id',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  draftId: number;

  @ApiProperty({
    example: true,
    description: 'Game auto time',
    required: true,
  })
  @IsBoolean()
  @IsOptional()
  autoTime: boolean;

  @ApiProperty({
    example: -100,
    description: 'Game pool points fixed home',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  poolPointsFixedHome: number;

  @ApiProperty({
    example: -100,
    description: 'Game pool points fixed away',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  poolPointsFixedAway: number;

  @ApiProperty({
    example: -100,
    description: 'Game pool bonus fixed home',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  poolBonusFixedHome: number;

  @ApiProperty({
    example: -100,
    description: 'Game pool bonus fixed away',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  poolBonusFixedAway: number;
}

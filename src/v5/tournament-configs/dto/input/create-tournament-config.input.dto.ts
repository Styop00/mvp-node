import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateTournamentConfigDto {
  @ApiProperty({
    description: 'Name of the Tournament',
    example: '1. Division Men',
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Tournament Game Deadline',
    example: '2025-05-31',
  })
  @IsOptional()
  @IsString()
  gameDeadLine: string;

  @ApiProperty({
    description: 'Tournament Free Reschedule End Date',
    example: '2024-12-31',
  })
  @IsOptional()
  @IsString()
  freeRescheduleUntilDate: string;

  @ApiProperty({
    description: 'Tournament Registration Deadline',
    example: '2024-12-31',
  })
  @IsOptional()
  @IsString()
  registrationDeadLine: string;

  @ApiProperty({
    description: 'Tournament Minimum Warmup Minutes',
    example: 30,
  })
  @IsOptional()
  @IsNumber()
  minimumWarmupMinutes: number;

  @ApiProperty({
    description: 'Tournament Games Expected Duration in Minutes',
    example: 120,
  })
  @IsNumber()
  expectedDurationMinutes: number;

  @ApiProperty({
    description: 'Tournament Games Cooldown in Minutes',
    example: 30,
  })
  @IsOptional()
  @IsNumber()
  cooldownMinutes: number;

  @ApiProperty({
    description: 'Refs Count Per Tournament Game',
    example: 3,
  })
  @IsOptional()
  @IsNumber()
  refsPerGame: number;

  @ApiProperty({
    description: 'Refs Count From Associations Per Tournament Game',
    example: 3,
  })
  @IsOptional()
  @IsBoolean()
  refsFromAssociations: boolean;

  @ApiProperty({
    description: 'Is Shot Clock Required in Tournament Game?',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  '24secRequired': boolean;

  @ApiProperty({
    description: 'Is Stats Required in Tournament Game?',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  statsRequired: boolean;

  @ApiProperty({
    description: 'Is Report Required in Tournament Game?',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  reportRequired: boolean;

  @ApiProperty({
    description: 'Default Score Sheet Type for Tournament Game',
    example: 2,
  })
  @IsOptional()
  @IsNumber()
  defaultScoreSheetType: number;

  @ApiProperty({
    description: 'Allow Adjusted Score Sheet for Tournament Game',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  allowAdjustedScoreSheet: boolean;

  @ApiProperty({
    description: 'Is Tournament Inactive?',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  inActive: boolean;

  @ApiProperty({
    description: 'Court Requirement Id for Tournament',
    example: 2,
  })
  @IsOptional()
  @IsNumber()
  courtRequirementId: number;

  @ApiProperty({
    description: 'Season Sport Id for Tournament',
    example: 1,
  })
  @IsOptional()
  @IsNumber()
  seasonSportId: number;

  @ApiProperty({
    description: 'Is Tournament Deleted?',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  deleted: boolean;

  @ApiProperty({
    description: 'Is TL Edit Enabled for Tournament',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  TLEditEnabled: boolean;

  @ApiProperty({
    description: 'Is Tournament Games Hidden?',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  gamesHidden: boolean;

  @ApiProperty({
    description: 'Tournament Information',
    example: 'Some Information About Tournament',
  })
  @IsOptional()
  @IsString()
  information: string;

  @ApiProperty({
    description: 'Tournament Game Earliest Start Time',
    example: '09-00',
  })
  @IsOptional()
  @IsString()
  earliestStart: string;

  @ApiProperty({
    description: 'Tournament CM Time Set End Time',
    example: '2025-12-31',
  })
  @IsOptional()
  @IsString()
  CMTimeSetUntil: string;

  @ApiProperty({
    description: 'Tournament Game Latest Start Time',
    example: '20:30',
  })
  @IsOptional()
  @IsString()
  latestStart: string;

  @ApiProperty({
    description: 'Coach License Type Id',
    example: 1,
  })
  @IsOptional()
  @IsNumber()
  coachLicenseTypeId: number;

  @ApiProperty({
    description: 'Tournament Referee Priority',
    example: 5,
  })
  @IsOptional()
  @IsNumber()
  refPrio: number;

  @ApiProperty({
    description: 'Tournament Allow Mentor Prospect',
    example: 0,
  })
  @IsOptional()
  @IsNumber()
  allowMentorProspect: number;

  @ApiProperty({
    description: 'Tournament Star Rating',
    example: 0,
  })
  @IsOptional()
  @IsNumber()
  starRating: number;

  @ApiProperty({
    description: 'Tournament Transportation Fee',
    example: 200,
  })
  @IsOptional()
  @IsNumber()
  transportationFee: number;
}

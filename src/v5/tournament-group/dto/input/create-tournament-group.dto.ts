import {
  IsString,
  IsInt,
  IsNumber,
  IsDate,
  IsOptional,
  IsBoolean,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTournamentGroupDto {
  @ApiProperty({
    description: 'Tournament Group Name',
    example: 'Tournament Group Name',
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Tournament Group Short Name',
    example: 'TGN',
  })
  @IsString()
  shortName: string;

  @ApiProperty({
    description: 'Gender Of The Tournament Players',
    example: 'Man',
  })
  @IsOptional()
  @IsString()
  gender: string;

  @ApiProperty({
    description: 'Tournament Players Age Group',
    example: 'Senior',
  })
  @IsOptional()
  @IsString()
  ageGroup: string;

  @ApiProperty({
    description: 'Hide From Rankings',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  hideFromRankings: boolean;

  @ApiProperty({
    description: 'Allow Mentor Prospect',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  allowMentorProspect: boolean;

  @ApiProperty({
    description: 'Star Rating',
    example: 2,
  })
  @IsOptional()
  @IsInt()
  starRating: number;

  @ApiProperty({
    description: 'Score Sheet Type Id',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  scoreSheetTypeId: number;

  @ApiProperty({
    description: 'Is Tournament Group Active',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  isActive: boolean;

  @ApiProperty({
    description: 'Tournament Group Min. Teams Count',
    example: 5,
  })
  @IsOptional()
  @IsInt()
  minTeams: number;

  @ApiProperty({
    description: 'Tournament Group Max. Teams Count',
    example: 15,
  })
  @IsOptional()
  @IsInt()
  maxTeams: number;

  @ApiProperty({
    description: 'Tournament Group Region Id',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  regionId: number;

  @ApiProperty({
    description: 'Tournament Group Registration Fee',
    example: 0,
  })
  @IsOptional()
  @IsNumber()
  registrationFee: number;

  @ApiProperty({
    description: 'Tournament Group Public Information',
    example: 'Some information about tournament group.',
  })
  @IsOptional()
  @IsString()
  information: string;

  @ApiProperty({
    description: 'Tournament Type Id',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  tournamentTypeId: number;

  @ApiProperty({
    description: 'Tournament Structure Id',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  tournamentStructureId: number;

  @ApiProperty({
    description: 'Tournament Registration Type Id',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  tournamentRegistrationTypeId: number;

  @ApiProperty({
    description: 'Tournament Start Date',
    example: '2023-09-05',
  })
  @IsOptional()
  @IsDate()
  startDate: Date;

  @ApiProperty({
    description: 'Tournament Start Date',
    example: '2024-05-31',
  })
  @IsOptional()
  @IsDate()
  endDate: Date;

  @ApiProperty({
    description: 'Tournament Referees Nomination Id',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  refNominationId: number;

  @ApiProperty({
    description: 'Tournament Referees Board Id',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  officialsTypeId: number;

  @ApiProperty({
    description: 'Tournament Levels',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  levels: number;

  @ApiProperty({
    description: 'Tournament Game Strategy Id',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  setGameStrategyId: number;

  @ApiProperty({
    description: 'Tournament Moving Strategy Id',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  movingStrategyId: number;

  @ApiProperty({
    description: 'Tournament Players License Type Id',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  playerLicenseTypeId: number;

  @ApiProperty({
    description: 'Tournament Penalty Type Id',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  penaltyTypeId: number;

  @ApiProperty({
    description: 'Tournament Show Birth In Score Sheet',
    example: false,
  })
  @IsOptional()
  @IsBoolean()
  showBirthInScoreSheet: boolean;

  @ApiProperty({
    description: 'Tournament Configs Id',
    example: 648,
  })
  @IsOptional()
  @IsInt()
  tournamentConfigsId: number;

  @ApiProperty({
    description: 'Tournament League Id',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  leagueId: number;
}

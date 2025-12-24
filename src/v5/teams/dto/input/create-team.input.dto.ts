import { IsString, IsInt, IsBoolean, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTeamDto {
  @ApiProperty({
    description: 'ID of the club',
    example: 2,
  })
  @IsOptional()
  @IsInt()
  clubId: number;

  @ApiProperty({
    description: 'Local name of the team',
    example: 'Local Team Name',
  })
  @IsOptional()
  @IsString()
  localName: string;

  @ApiProperty({
    description: 'Deleted flag',
    example: false,
  })
  @IsOptional()
  @IsBoolean()
  deleted: boolean;

  @ApiProperty({
    description: 'Team ID from the previous season',
    example: 0,
  })
  @IsOptional()
  @IsInt()
  ancestorId: number;

  @ApiProperty({
    description: 'Calendar key',
    example: '0123456789',
  })
  @IsOptional()
  @IsString()
  calKey: string;

  @ApiProperty({
    description: 'Official Type Id',
    example: 0,
  })
  @IsOptional()
  @IsInt()
  officialTypeId: number;

  @ApiProperty({
    description: 'Official Team Id',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  officialTeamId: number;

  @ApiProperty({
    description: 'Tournament name',
    example: 'Spring Tournament',
  })
  @IsOptional()
  @IsString()
  tournamentName: string;

  @ApiProperty({
    description: 'Gender',
    example: 'Male',
  })
  @IsOptional()
  @IsString()
  gender: string;

  @ApiProperty({
    description: 'Team Players Age Group',
    example: 'Senior',
  })
  @IsOptional()
  @IsString()
  ageGroup: string;

  @ApiProperty({
    description: 'It is the 1st,2nd, 3rd etc team in the club',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  clubRank: number;

  @ApiProperty({
    description: 'Season Sport Id For Team',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  seasonSportId: number;
}

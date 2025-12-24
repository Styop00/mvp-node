import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateConflictDto {
  @ApiProperty({
    example: 1,
    description: 'Game id',
    required: true,
  })
  @IsNumber()
  gameId: number;

  @ApiProperty({
    example:
      'The match is after 20:30 which according to the association is the latest start in S1',
    description: 'Conflict related to the start time',
  })
  @IsString()
  @IsOptional()
  startTime: string;

  @ApiProperty({
    example:
      "2023-02-09 is blocked by the association: Women's national competition DK-Russia",
    description: 'Conflict related to the blocked association',
  })
  @IsString()
  @IsOptional()
  blockedAssociation: string;

  @ApiProperty({
    example: 'BK Amager 2 has blocked the date with reason: BMS cup',
    description: 'Conflict related to the blocked team',
  })
  @IsString()
  @IsOptional()
  blockedTeam: string;

  @ApiProperty({
    example:
      'Kamp 127809 Grøndal EV.2 - Frederiksberg 2020-09-20 08:00 Hillerødgades Sports Hall is too close according to rules on rest days',
    description: 'Conflict related to the other game',
  })
  @IsString()
  @IsOptional()
  gamesToClose: string;

  @ApiProperty({
    example:
      'Match on the same court 882635 TSG Floorball Fighters - Retro Bears 2022-02-28 19:37 is too close',
    description: 'Conflict related to the game on the same court',
  })
  @IsString()
  @IsOptional()
  gamesOnCourt: string;

  @ApiProperty({
    example:
      'The pitch is reserved for another 09:45:00 to 11:30:00 Match 882528 U11 D MB Sunds Seahawks FC Karup Comets',
    description: 'Conflict related to the reservations',
  })
  @IsString()
  @IsOptional()
  reservations: string;

  @ApiProperty({
    example:
      'Zmnako Mohammedpour has another match on the same day: 13:30 40063106 U13DMØ1-2A Hørsholm 2 - ALBA 1 Rungsted Skole',
    description: 'Conflict related to the coaches',
  })
  @IsString()
  @IsOptional()
  coaches: string;

  @ApiProperty({
    example: 'The home team has no stoppage time on the pitch 19:33 to 21:18',
    description: 'Conflict related to the court',
  })
  @IsString()
  @IsOptional()
  hasCourt: string;

  @ApiProperty({
    example: false,
    description: 'Ignore conflict for association',
  })
  @IsBoolean()
  @IsOptional()
  ignoreAssociations: boolean;

  @ApiProperty({
    example: false,
    description: 'Ignore conflict for home team',
  })
  @IsBoolean()
  @IsOptional()
  ignoreHome: boolean;

  @ApiProperty({
    example: false,
    description: 'Ignore conflict for away team',
  })
  @IsBoolean()
  @IsOptional()
  ignoreAway: boolean;
}

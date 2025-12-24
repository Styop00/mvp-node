import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateCoachHistoryDto {
  @ApiProperty({
    example: 'Warriors',
    description: 'Name of the team',
    required: true,
  })
  @IsString()
  readonly teamName: string;

  @ApiProperty({
    example: 'Golden State',
    description: 'Name of the club',
    required: true,
  })
  @IsString()
  readonly clubName: string;

  @ApiProperty({
    example: 'NBA Finals',
    description: 'Name of the tournament',
    required: false,
  })
  @IsOptional()
  @IsString()
  readonly tournamentName?: string;

  @ApiProperty({
    example: '2023-2024',
    description: 'Name of the season',
    required: false,
  })
  @IsOptional()
  @IsString()
  readonly seasonName?: string;

  @ApiProperty({
    example: 1,
    description: 'Coach ID',
    required: true,
  })
  @IsInt()
  readonly coachId: number;

  @ApiProperty({
    example: 5,
    description: 'Number of MVP awards',
    required: false,
  })
  @IsOptional()
  @IsInt()
  readonly mvp?: number;
}

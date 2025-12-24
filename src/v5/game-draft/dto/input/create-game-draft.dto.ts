import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsDate, IsNumber, IsOptional } from 'class-validator';

export declare class CreateGameDraftDto {
  @ApiProperty({
    example: 1,
    description: 'Round id',
    required: true,
  })
  @IsNumber()
  roundId: number;

  @ApiProperty({
    example: 1,
    description: 'Tournament id',
    required: true,
  })
  @IsNumber()
  tournamentId: number;

  @ApiProperty({
    example: 1,
    description: 'Pool id',
  })
  @IsNumber()
  @IsOptional()
  poolId: number;

  @ApiProperty({
    example: '2024-01-01',
    description: 'Game date',
  })
  @IsDate()
  @IsOptional()
  termDate: Date;

  @ApiProperty({
    example: 1,
    description: 'Home team pool key',
    required: true,
  })
  @IsNumber()
  homeKey: number;

  @ApiProperty({
    example: 2,
    description: 'Guest team pool key',
  })
  @IsNumber()
  @IsOptional()
  awayKey: number;

  @ApiProperty({
    example: 1,
    description: 'Round number',
    required: true,
  })
  @IsNumber()
  roundNumber: number;

  @ApiProperty({
    example: 0,
    description: 'Poll id cross master',
  })
  @IsNumber()
  @IsOptional()
  poolIdCrossMaster: number;

  @ApiProperty({
    example: 0,
    description: 'Poll id cross slave',
  })
  @IsNumber()
  @IsOptional()
  poolIdCrossSlave: number;

  @ApiProperty({
    example: false,
    description: 'Is switch optimized',
  })
  @IsBoolean()
  @IsOptional()
  switchOptimized: boolean;
}

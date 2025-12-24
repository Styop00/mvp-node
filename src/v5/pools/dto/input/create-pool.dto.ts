import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePoolDto {
  @ApiProperty({
    description: 'Id of the Pool',
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  id: number;

  @ApiProperty({
    description: 'Pool Name',
    example: 'Pool 1',
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Tournament id',
    example: 1,
  })
  @IsNumber()
  tournamentId: number;

  @ApiProperty({
    description: 'Games between teams',
    example: 2,
  })
  @IsNumber()
  gamesBetween: number;

  @ApiProperty({
    description: 'Teams count in the pool',
    example: 10,
  })
  @IsNumber()
  teamsCount: number;

  @ApiProperty({
    description: 'Is Pool Deleted',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  deleted: boolean;
}

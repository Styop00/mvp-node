import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsInt, IsDate, IsNumber } from 'class-validator';

export class CreateRegistrationDto {
  @ApiProperty({
    description: 'Number of teams or participants registered',
    example: 5,
  })
  @IsOptional()
  @IsInt()
  count: number;

  @ApiProperty({
    description: 'Level of the team or participants',
    example: 2,
  })
  @IsOptional()
  @IsInt()
  level: number;

  @ApiProperty({
    description: 'ID of the tournament group being registered for',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  tournamentGroupId: number;

  @ApiProperty({
    description: 'ID of the club registering',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  clubId: number;
}

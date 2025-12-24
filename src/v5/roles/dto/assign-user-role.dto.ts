import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class AssignUserRoleDto {
  @ApiProperty({
    example: 19,
    description: 'season sport id',
    required: true,
  })
  @IsNumber()
  readonly seasonSportId: number;

  @ApiProperty({
    example: 1,
    description: 'Team id',
    required: true,
  })
  @IsOptional()
  @IsNumber()
  readonly teamId: number;

  @ApiProperty({
    example: 1,
    description: 'Team id',
    required: true,
  })
  @IsOptional()
  @IsNumber()
  readonly clubId: number;
}

import { IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCourtPriorityDto {
  @ApiProperty({
    example: 'Court name',
    description: 'name of the court',
    required: true,
  })
  @IsNumber()
  @IsOptional()
  readonly courtPreferenceId: number;

  @ApiProperty({
    example: 1,
    description: 'id of the team',
    required: true,
  })
  @IsNumber()
  readonly teamId: number;

  @ApiProperty({ example: 1, description: 'id of the club', required: true })
  @IsNumber()
  @IsOptional()
  readonly clubId: number;

  @ApiProperty({ example: 1, description: 'id of the court', required: true })
  @IsNumber()
  @IsOptional()
  readonly courtId: number;
  
  @ApiProperty({ example: 1, description: 'id of the court', required: true })
  @IsNumber()
  @IsOptional()
  readonly courtPriorityNumber: number;
}

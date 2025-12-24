import { IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCourtDto {
  @ApiProperty({
    example: 'Court name',
    description: 'name of the court',
    required: true,
  })
  @IsString()
  @IsOptional()
  readonly name: string;

  @ApiProperty({
    example: 1,
    description: 'id of the venue where the court is located',
    required: true,
  })
  @IsNumber()
  readonly venueId: number;

  @ApiProperty({ example: 2000, description: 'court length' })
  @IsNumber()
  @IsOptional()
  readonly length: number;

  @ApiProperty({ example: 1000, description: 'court width' })
  @IsNumber()
  @IsOptional()
  readonly width: number;

  @ApiProperty({ example: 100, description: 'court side space' })
  @IsOptional()
  readonly sideSpace: number;

  @ApiProperty({ example: 50, description: 'court end space' })
  @IsOptional()
  readonly endSpace: number;

  @ApiProperty({ example: true, description: 'is court active' })
  @IsOptional()
  readonly inActive: boolean;

  @ApiProperty({ example: true, description: 'is court deleted' })
  @IsOptional()
  readonly deleted: boolean;
}

import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional } from 'class-validator';

export class PlayerLicenseDto {
  @ApiProperty({
    example: 1,
    description: 'player license id',
  })
  @IsOptional()
  licenseId?: number;

  @ApiProperty({
    example: '2024-09-01',
    description: 'License start date',
    required: true,
  })
  @IsOptional()
  start: Date | string;

  @ApiProperty({
    example: 'John Doe',
    description: 'Full name of the person',
    required: true,
  })
  @IsOptional()
  end: Date | string;

  @ApiProperty({
    example: false,
    description: 'Is player playing on contract',
  })
  @IsOptional()
  @IsBoolean()
  onContract: boolean;

  @ApiProperty({
    example: 1,
    description: 'The season sport id',
  })
  @IsOptional()
  @IsNumber()
  seasonSportId: number;

  @ApiProperty({
    example: 1,
    description: 'The user id',
  })
  @IsOptional()
  @IsNumber()
  userId: number;
}

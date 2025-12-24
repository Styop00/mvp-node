import { IsBoolean, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserSeasonSportsDto {
  @ApiProperty({
    description: 'Is User Season Sport Active?',
    example: true,
  })
  @IsBoolean()
  @IsOptional()
  isActive: boolean;

  @ApiProperty({
    description: 'Season Sport Id',
    example: 1,
  })
  @IsNumber()
  seasonSportId: number;

  @ApiProperty({
    description: 'User Id',
    example: 1,
  })
  @IsNumber()
  userId: number;
}

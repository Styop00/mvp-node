import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
} from 'class-validator';

export class AddUserInputDto {
  @ApiProperty({
    description: 'User email',
    example: 'testemail@test.com',
  })
  @IsOptional()
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Player number',
    example: '7',
  })
  @IsOptional()
  @IsString()
  number: string;

  @ApiProperty({
    description: 'The player name',
    example: 'test name',
  })
  @IsOptional()
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Season Sport Id For Team',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  seasonSportId: number;
}

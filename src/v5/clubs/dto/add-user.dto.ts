import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNumber } from 'class-validator';

export class AddUserDto {
  @ApiProperty({
    example: 'test@gmail.com',
    description: 'User email',
    required: true,
  })
  @IsEmail()
  readonly email: string;

  @ApiProperty({
    example: 19,
    description: 'Season sport id',
    required: false,
  })
  @IsNumber()
  readonly seasonSportId: number;
}

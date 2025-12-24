import { ApiProperty } from '@nestjs/swagger';
import { IsEmail } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    example: 'user@example.com',
    description: 'email address',
    required: true,
  })
  @IsEmail({}, { message: 'Email should be a valid email address' })
  readonly email: string;

  @ApiProperty({
    example: 'password*',
    description: 'password for login',
    required: true,
  })
  password: string;
}

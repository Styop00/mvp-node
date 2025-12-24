import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';
import { IsEmail, IsOptional } from 'class-validator';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ApiProperty({
    example: 'user@example.com',
    description: 'email address',
    required: true,
  })
  @IsOptional()
  @IsEmail({}, { message: 'Email should be a valid email address' })
  email?: string;
}

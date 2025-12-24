import { IsEmail, IsOptional, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../../users.model';
import { IsUnique } from 'libs/decorators/is-uniqe-validator-decorator';

export class CreateUserDto {
  @ApiProperty({
    example: 'user@example.com',
    description: 'email address',
    required: true,
  })
  @IsEmail({}, { message: 'Email should be a valid email address' })
  @IsUnique(User, 'email', { message: 'Email must be unique.' })
  email: string;

  @ApiProperty({
    example: 'password*',
    description: 'Password for login.',
    required: true,
  })
  @Length(8, undefined, {
    message: 'Password must be longer than 8 characters.',
  })
  @IsOptional()
  password: string;

  @ApiProperty({ example: 'John', description: 'user full name' })
  @IsString()
  @IsOptional()
  name: string | null;

  @IsOptional()
  picture: string | null;

  @IsOptional()
  disableEmails: boolean | null;

  @ApiProperty({ example: 20000, description: 'club license' })
  @IsOptional()
  license: number | null;

  @ApiProperty({ example: 'male', description: 'user gender' })
  @IsOptional()
  readonly gender: string | null;

  @ApiProperty({ example: 1970, description: 'user birth year' })
  @IsOptional()
  readonly birthYear: number | null;

  @ApiProperty({ example: '01', description: 'user birth month' })
  @IsOptional()
  readonly birthMonth: number | null;

  @ApiProperty({ example: '30', description: 'user birth day' })
  @IsOptional()
  readonly birthDay: number | null;

  @ApiProperty({ example: 'USA', description: 'user nationality' })
  @IsOptional()
  readonly nationality: string | null;

  @ApiProperty({ example: 'USA', description: 'user country' })
  @IsOptional()
  readonly country?: string | null;

  @ApiProperty({ example: 'USA', description: 'user city' })
  @IsOptional()
  readonly city?: string | null;

  @ApiProperty({ example: 'USA', description: 'user city' })
  @IsOptional()
  readonly postalCode?: string | null;

  @ApiProperty({ example: 'USA', description: 'user addressLine1' })
  @IsOptional()
  readonly addressLine1?: string | null;

  @ApiProperty({ example: 'USA', description: 'user addressLine2' })
  @IsOptional()
  readonly addressLine2?: string | null;

  @ApiProperty({ example: 'USA', description: 'user addressLine2' })
  @IsOptional()
  readonly latlng?: string | null;

  @ApiProperty({ example: 'USA', description: 'user addressLine2' })
  @IsOptional()
  readonly debtorNumber?: string | null;

  @ApiProperty({ example: 'USA', description: 'user addressLine2' })
  @IsOptional()
  readonly phoneNumbers?: string | null;

  @ApiProperty({ example: false, description: 'verification status' })
  @IsOptional()
  readonly isVerified: boolean;
}

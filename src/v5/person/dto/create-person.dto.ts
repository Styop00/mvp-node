import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';

export class CreatePersonDto {
  @ApiProperty({
    example: 123456,
    description: 'Unique external ID of the person',
    required: true,
  })
  @IsOptional()
  readonly externalId?: number;

  @ApiProperty({
    example: 'john.doe@example.com',
    description: 'Email address of the person',
    required: true,
  })
  @IsOptional()
  readonly email?: string;

  @ApiProperty({
    example: 'John Doe',
    description: 'Full name of the person',
    required: true,
  })
  @IsOptional()
  readonly name?: string;

  @ApiProperty({
    example: 1,
    description: 'The ID of the associated coach',
    required: false,
  })
  @IsOptional()
  readonly coachId?: number;

  @ApiProperty({
    example: 1,
    description: 'The ID of the associated referee (refId)',
    required: false,
  })
  @IsOptional()
  readonly refId?: number;

  @ApiProperty({
    example: 1,
    description: 'The ID of the associated player',
    required: false,
  })
  @IsOptional()
  readonly playerId?: number;

  @ApiProperty({
    example: 1,
    description: 'The ID of the associated season sport',
    required: true,
  })
  @IsOptional()
  readonly seasonSportId?: number;

  @ApiProperty({
    example: false,
    description: 'Indicates if the person record is deleted',
    required: true,
  })
  @IsOptional()
  readonly deleted?: boolean;

  @ApiProperty({
    example: 1,
    description: 'The ID of the associated user',
    required: true,
  })
  @IsOptional()
  readonly userId?: number;

  @ApiProperty({
    example: '123 Main St',
    description: 'First line of the address',
    required: false,
  })
  @IsOptional()
  readonly addressLine1?: string;

  @ApiProperty({
    example: 'Apt 4B',
    description: 'Second line of the address',
    required: false,
  })
  @IsOptional()
  readonly addressLine2?: string;

  @ApiProperty({
    example: '90210',
    description: 'Postal code of the address',
    required: false,
  })
  @IsOptional()
  readonly postalCode?: string;

  @ApiProperty({
    example: 'Los Angeles',
    description: 'City of the address',
    required: false,
  })
  @IsOptional()
  readonly city?: string;

  @ApiProperty({
    example: 'USA',
    description: 'Country of the address',
    required: false,
  })
  @IsOptional()
  readonly country?: string;

  @ApiProperty({
    example: '1234567890',
    description: 'Phone numbers of the person',
    required: false,
  })
  @IsOptional()
  readonly phoneNumbers?: string;

  @ApiProperty({
    example: true,
    description: 'Indicates if the person is active',
    required: true,
  })
  @IsOptional()
  readonly isActive?: boolean;

  @ApiProperty({
    example: '34.0522,-118.2437',
    description: 'Latitude and longitude coordinates',
    required: false,
  })
  @IsOptional()
  readonly latlng?: string;

  @ApiProperty({
    example: 'ChIJ7cmZVwkFwoARcfrgqYJY1Xw',
    description: 'Google Place ID for the location',
    required: false,
  })
  @IsOptional()
  readonly placeId?: string;

  @ApiProperty({
    example: 'D123456',
    description: 'Debtor number associated with the person',
    required: false,
  })
  @IsOptional()
  readonly debtorNumber?: string;

}

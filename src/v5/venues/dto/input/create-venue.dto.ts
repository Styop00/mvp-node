import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsE164FormattedPhoneNumber } from 'libs/decorators/is-danish-number-validator-decorator';

export class CreateVenueDto {
  @ApiProperty({
    description: 'Name of the venue',
    example: 'Main Hall',
  })
  @IsString()
  @IsOptional()
  name: string;

  @ApiProperty({
    description: 'Address Line 1 of the venue',
    example: '123 Main St',
  })
  @IsString()
  @IsOptional()
  addressLine1: string;

  @ApiProperty({
    description: 'Address Line 2 of the venue',
    example: 'Suite 100',
    required: false,
  })
  @IsString()
  @IsOptional()
  addressLine2?: string;

  @ApiProperty({
    description: 'Postal code of the venue',
    example: '12345',
  })
  @IsOptional()
  postalCode: string;

  @ApiProperty({
    description: 'Postal city of the venue',
    example: 'City',
  })
  @IsOptional()
  postalCity: string;

  @ApiProperty({
    description: 'Country of the venue',
    example: 'Denmark',
  })
  @IsString()
  @IsOptional()
  country: string;

  @ApiProperty({
    description: 'Phone number of the venue',
    example: '00000000',
  })
  @IsE164FormattedPhoneNumber({ message: 'Invalid format of phone number' })
  @IsOptional()
  phoneNumber: string;

  @ApiProperty({
    description: 'Web address of the venue',
    example: 'https://example.com',
    required: false,
  })
  @IsString()
  @IsOptional()
  webAddress?: string;

  @ApiProperty({
    description: 'Indicates if the venue is inactive',
    example: false,
  })
  @IsOptional()
  inActive: boolean;

  @ApiProperty({
    description: 'Latitude and Longitude of the venue',
    example: '55.6761, 12.5683',
  })
  @IsOptional()
  latLng: string;

  @ApiProperty({
    description: 'Place ID of the venue',
    example: 'ChIJOwg_06VPwokRYv534QaPC8g',
  })
  @IsOptional()
  placeId: string;

  @ApiProperty({
    description: 'Calendar key of the venue',
    example: 'cal-12345',
  })
  @IsOptional()
  calKey: string;
}

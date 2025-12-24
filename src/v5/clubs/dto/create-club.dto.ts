import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateClubDto {
  @ApiProperty({
    example: 'Club name',
    description: 'club name',
    required: true,
  })
  @IsString()
  @IsOptional()
  readonly name: string;

  @ApiProperty({
    example: 'VIA Hallen',
    description: 'club building',
    required: false,
  })
  @IsString()
  @IsOptional()
  readonly building: string;

  @ApiProperty({
    example: 'Yderholmvej 59A',
    description: 'club address line 1',
    required: false,
  })
  @IsString()
  @IsOptional()
  readonly addressLine1: string;

  @ApiProperty({
    example: 'Solrød',
    description: 'club address line 2',
    required: false,
  })
  @IsString()
  @IsOptional()
  readonly addressLine2: string;

  @ApiProperty({
    example: '4600 Køge',
    description: 'club postal code',
    required: false,
  })
  @IsOptional()
  readonly postalCode: string;

  @ApiProperty({
    example: 'Århus',
    description: 'club postal city',
    required: false,
  })
  @IsOptional()
  readonly postalCity: string;

  @ApiProperty({
    example: 'Denmark',
    description: 'club country',
    required: false,
  })
  @IsOptional()
  readonly country: string;

  //this should be converted to a regionId and point to a table called Region where we have regions for each organizer
  @ApiProperty({
    example: 'Syddanmark',
    description: 'club public region',
    required: false,
  })
  @IsOptional()
  readonly regionId: string;

  @ApiProperty({
    example: '00000000',
    description: 'club phone number 1',
    required: false,
  })
  @IsOptional()
  readonly phoneNumber1: string;
  @ApiProperty({
    example: '11111111',
    description: 'club phone number 2',
    required: false,
  })
  @IsOptional()
  readonly phoneNumber2: string;

  @ApiProperty({
    example: 'clubemail@gmail.com',
    description: 'club email address',
    required: false,
  })
  @IsOptional()
  readonly email: string;

  @ApiProperty({
    example: 'Basketball Star Academy',
    description: 'public notes',
    required: false,
  })
  @IsOptional()
  readonly publicNotes: string;

  @ApiProperty({
    example: 'Example internal notes',
    description: 'club internal notes',
    required: false,
  })
  @IsOptional()
  readonly internalNotes: string;

  @ApiProperty({
    example: 'https://your.club.address.com',
    description: 'club web address',
    required: false,
  })
  @IsOptional()
  readonly webAddress: string;

  @ApiProperty({
    example: 'UIF',
    description: 'club alias',
    required: false,
  })
  @IsOptional()
  readonly alias: string;

  @ApiProperty({
    example: false,
    description: 'is club locked',
    required: false,
  })
  @IsOptional()
  readonly locked: boolean;

  @ApiProperty({
    example: 'UIF',
    description: 'club short name',
    required: false,
  })
  @IsOptional()
  readonly shortName: string;

  @ApiProperty({
    example: false,
    description: 'is club deleted',
    required: false,
  })
  @IsOptional()
  readonly deleted: boolean;

  @ApiProperty({
    example: false,
    description: 'is club active',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  readonly isActive: boolean;

  @ApiProperty({
    example: 'DBBF',
    description: 'district where your club is located',
    required: false,
  })
  @IsOptional()
  readonly district: string;

  @ApiProperty({
    example: 'active',
    description: 'your club status',
    required: false,
  })
  @IsOptional()
  readonly status: string;

  @ApiProperty({
    example: 'active',
    description: 'your club status',
    required: false,
  })
  @IsOptional()
  inActive: boolean;

  @ApiProperty({
    example: 'active',
    description: 'your club cal Key',
    required: false,
  })
  @IsOptional()
  calKey: string;

  @ApiProperty({
    example: 200000,
    description: 'club license',
    required: false,
  })
  @IsOptional()
  readonly license: number;
}

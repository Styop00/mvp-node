import { ApiProperty } from '@nestjs/swagger';
import { IsDefined, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateRefereeDto {
  @ApiProperty({
    example: 'John',
    description: 'Name of the referee',
    required: true,
  })
  @IsNotEmpty()
  @IsDefined()
  readonly name: string;

  @ApiProperty({
    example: 'example@example.com',
    description: 'Email of the referee',
    required: true,
  })
  @IsNotEmpty()
  @IsDefined()
  readonly email: string;

  @ApiProperty({
    example: 1,
    description: 'Id of the referee',
    required: true,
  })
  @IsOptional()
  readonly refId: number;

  @ApiProperty({
    example: 20,
    description: 'Id of the season sport',
    required: true,
  })
  @IsOptional()
  readonly seasonSportId: number;

  @ApiProperty({
    example: 'REF123',
    description: 'Unique license number for the referee',
    required: false,
  })
  @IsOptional()
  readonly license?: number;

  @ApiProperty({
    example: true,
    description: 'Indicates if the referee is active',
    required: false,
  })
  @IsOptional()
  readonly isActive?: boolean;

  @ApiProperty({
    example: 1,
    description: 'ID of the associated person',
    required: false,
  })
  @IsOptional()
  readonly userId?: number;

  @ApiProperty({
    example: '2023-01-15',
    description: 'Date when the referee passed the exam',
    required: false,
  })
  @IsOptional()
  readonly examDate?: string;

  @ApiProperty({
    example: 'Country',
    description: 'Country of referee',
    required: false,
  })
  @IsOptional()
  readonly country?: string;

  @ApiProperty({
    example: 'Address',
    description: 'Address line of referee',
    required: false,
  })
  @IsOptional()
  readonly addressLine1?: string;

  @ApiProperty({
    example: 'Address',
    description: 'Address line of referee',
    required: false,
  })
  @IsOptional()
  readonly addressLine2?: string;

  @ApiProperty({
    description: 'Postal code of referee',
    example: '12345',
  })
  @IsOptional()
  readonly postalCode?: string;

  @ApiProperty({
    description: 'City of referee',
    example: 'City',
  })
  @IsOptional()
  readonly city?: string;

  @ApiProperty({
    description: 'Phone number of referee',
    example: '12345678',
  })
  @IsOptional()
  readonly phoneNumbers?: string;

  @ApiProperty({
    description: 'Debt or number of referee',
    example: '',
  })
  @IsOptional()
  readonly debtorNumber?: string;

  @ApiProperty({
    example: 'Group A',
    description: 'Men’s group the referee belongs to',
    required: false,
  })
  @IsOptional()
  readonly menGroup?: string;

  @ApiProperty({
    example: 'Group B',
    description: 'Women’s group the referee belongs to',
    required: false,
  })
  @IsOptional()
  readonly womenGroup?: string;

  @ApiProperty({
    example: '2023-05-01',
    description: 'Date when the absence was last updated',
    required: false,
  })
  @IsOptional()
  readonly absenseUpdated?: string;

  @ApiProperty({
    example: 0,
    description: 'Current absence status of the referee',
    required: false,
  })
  @IsOptional()
  readonly absenseStatus?: number;

  @ApiProperty({
    example: 2,
    description: 'Action ID related to the referee’s absence',
    required: false,
  })
  @IsOptional()
  readonly absenseActionId?: number;

  @ApiProperty({
    example: 5,
    description: 'Prio  of the referee',
    required: false,
  })
  @IsOptional()
  readonly prio?: number;

  @ApiProperty({
    example: 5,
    description: 'Prio max  of the referee',
    required: false,
  })
  @IsOptional()
  readonly prioMax?: number;

  @ApiProperty({
    example: true,
    description: 'Only with better of referee',
    required: false,
  })
  @IsOptional()
  readonly onlyWithBetter?: boolean;

  @ApiProperty({
    example: 5,
    description: 'Maximum star rating for the referee',
    required: false,
  })
  @IsOptional()
  readonly maxStarRating?: number;

  @ApiProperty({
    example: true,
    description: 'Mentor indicator',
    required: false,
  })
  @IsOptional()
  readonly mentor?: boolean;

  @ApiProperty({
    example: false,
    description: 'Prospect indicator',
    required: false,
  })
  @IsOptional()
  readonly prospect?: boolean;

  @ApiProperty({
    example: true,
    description: 'Reserve indicator',
    required: false,
  })
  @IsOptional()
  readonly reserve?: boolean;

  @ApiProperty({
    example: 1,
    description: 'Minimum MVP win count to display',
    required: false,
    default: 1,
  })
  @IsOptional()
  readonly showwinMvpMin?: number;

  @ApiProperty({
    example: 6,
    description: 'Maximum MVP win count to display',
    required: false,
    default: 6,
  })
  @IsOptional()
  readonly showwinMvpMax?: number;

  @ApiProperty({
    example: 100,
    description: 'Maximum MVP distance to display',
    required: false,
    default: 100,
  })
  @IsOptional()
  readonly showwinMvpMaxDistance?: number;

  @ApiProperty({
    example: 1,
    description: 'Notify on new MVP win',
    required: false,
    default: 1,
  })
  @IsOptional()
  readonly showwinMvpNotifyOnNew?: number;

  @ApiProperty({
    example: 3,
    description: 'Commissioner level of the referee',
    required: false,
  })
  @IsOptional()
  readonly commisionerLevel?: number;

  @ApiProperty({
    example: 2,
    description: 'Evaluator level of the referee',
    required: false,
  })
  @IsOptional()
  readonly evaluatorLevel?: number;

  @ApiProperty({
    example: false,
    description: 'Indicator for whether the referee can judge 3-point shots',
    required: false,
  })
  @IsOptional()
  readonly canThree?: boolean;
}

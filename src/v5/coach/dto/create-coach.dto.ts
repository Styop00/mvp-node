import { ApiProperty } from '@nestjs/swagger';

export class CreateCoachDto {
  @ApiProperty({
    example: 1000000,
    description: 'The unique coach license identifier',
    required: true,
  })
  readonly license: number;

  @ApiProperty({
    example: 123,
    description: 'The unique person ID for the coach',
    required: true,
  })
  readonly personId: number;

  @ApiProperty({
    example: 'Level 1',
    description: 'The coaching level or certification level',
    required: true,
  })
  readonly level: string;

  @ApiProperty({
    example: '2024-01-01',
    description: 'The start date of the coach license',
    required: true,
  })
  readonly start: string;

  @ApiProperty({
    example: '2025-01-01',
    description: 'The end date of the coach license',
    required: true,
    type: String,
  })
  readonly end: string;

  @ApiProperty({
    example: 'MASTER-5678',
    description: 'The unique master license associated with the coach',
    required: false,
  })
  readonly masterLicense?: number;
}

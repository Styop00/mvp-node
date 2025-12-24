import { ApiProperty } from '@nestjs/swagger';

export class CreatePlayerDto {
  @ApiProperty({
    example: '12345',
    description: 'The license number of the player',
    required: true,
  })
  readonly license: string;

  @ApiProperty({
    example: 1,
    description: 'The ID of the associated person',
    required: true,
  })
  readonly personId: number;

  @ApiProperty({
    example: '10',
    description: 'The jersey number of the player',
    required: true,
  })
  readonly jerseyNumber: string;
}

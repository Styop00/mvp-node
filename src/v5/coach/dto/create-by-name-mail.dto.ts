import { ApiProperty } from '@nestjs/swagger';

export class CreateCoachByNameEmailDto {
  @ApiProperty({
    example: 'John',
    description: "Coach's name",
    required: true,
  })
  readonly name: string;

  @ApiProperty({
    example: 'test@test.com',
    description: 'The email of coach',
    required: true,
  })
  readonly email: string;

  @ApiProperty({
    example: 20,
    description: 'Season Sport Id',
    required: false,
  })
  readonly seasonSportId: number;
}

import { ApiProperty } from '@nestjs/swagger';

export class CreateRoleDto {
  @ApiProperty({
    example: 'role_111',
    description: 'role value',
    required: true,
  })
  readonly value: string;

  @ApiProperty({
    example: 'Club manager',
    description: 'role description',
    required: true,
  })
  readonly description: string;
}

import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSportDto {
  @ApiProperty({
    description: 'Name of the Sport',
    example: 'Basketball',
  })
  @IsString()
  name: string;
}

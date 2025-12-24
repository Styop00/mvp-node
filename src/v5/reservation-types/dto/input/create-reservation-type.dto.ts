import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateReservationTypeDto {
  @ApiProperty({
    description: 'Reservation Type Name',
    example: 'Reservation Type Name',
  })
  @IsString()
  text: string;
}

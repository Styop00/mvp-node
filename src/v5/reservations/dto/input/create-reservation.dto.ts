import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateReservationDto {
  @ApiProperty({
    description: 'Reservation Start Time',
    example: '10:00',
  })
  @IsString()
  @IsOptional()
  startTime: string;

  @ApiProperty({
    description: 'Reservation End Time',
    example: '12:00',
  })
  @IsString()
  @IsOptional()
  endTime: string;

  @ApiProperty({
    description: 'Reservation Text',
    example: 'Info About Reservation',
  })
  @IsString()
  @IsOptional()
  text: string;

  @ApiProperty({
    description: 'Reservation Type id',
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  typeId: number;

  @ApiProperty({
    description: 'Reservation Time Slot id',
    example: 1,
  })
  @IsNumber()
  timeSlotId: number;

  @ApiProperty({
    description: 'Reservation Club id',
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  clubId: number;

  @ApiProperty({
    description: 'Reservation Team id',
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  teamId: number;

  @ApiProperty({
    description: 'Reservation Game id',
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  gameId: number;

  @ApiProperty({
    description: 'Reservation User id',
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  userId: number;

  @ApiProperty({
    description: 'Reservation age group id',
    example: 'U19',
  })
  @IsString()
  @IsOptional()
  ageGroup: string;

  @ApiProperty({
    description: 'Is Reservation deleted',
    example: true,
  })
  @IsNumber()
  @IsOptional()
  isDeleted: boolean;
}

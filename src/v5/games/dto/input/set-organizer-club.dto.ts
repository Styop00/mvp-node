import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional } from 'class-validator';

export default class SetOrganizerClubDto {
  @ApiProperty({
    example: 1,
    description: 'Organizer club id',
  })
  @IsNumber()
  clubId: number;

  @ApiProperty({
    example: false,
    description:
      'Set organizer club for whole games in the same pool and round',
  })
  @IsBoolean()
  @IsOptional()
  forWholeGroup: boolean;
}

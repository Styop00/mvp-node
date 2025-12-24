import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTournamentRegistrationTypeDto {
  @ApiProperty({
    description: 'Tournament Registration Type Name',
    example: 'Tournament Structure Name',
  })
  @IsString()
  name: string;
}

import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTournamentStructureDto {
  @ApiProperty({
    description: 'Tournament Structure Name',
    example: 'Tournament Structure Name',
  })
  @IsString()
  name: string;
}

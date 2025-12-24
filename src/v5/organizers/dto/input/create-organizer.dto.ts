import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrganizerDto {
  @ApiProperty({
    description: 'Number of the organizer',
    example: 1,
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Invoice prefix of the organizer',
    example: 'Main Hall',
  })
  @IsString()
  invoicePrefix: string;

  @ApiProperty({
    description: 'Next Invoice number of the organizer',
    example: '123 Main St',
  })
  @IsOptional()
  nextInvoiceNumber: number;

  @ApiProperty({
    description: 'Next coach License of the organizer',
    example: 'Suite 100',
  })
  @IsOptional()
  nextCoachLicense?: number;
}

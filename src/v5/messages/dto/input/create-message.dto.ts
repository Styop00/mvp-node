import { IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMessageDto {
  @ApiProperty({
    description: 'Number of the organizer',
    example: 1,
  })
  @IsNumber()
  typeId: number;

  @ApiProperty({
    description: 'Number of the organizer',
    example: 1,
  })
  @IsNumber()
  userId: number;

  @ApiProperty({
    description: 'Number of the organizer',
    example: 1,
  })
  @IsNumber()
  restriction: number;

  @ApiProperty({
    description: 'Number of the organizer',
    example: 1,
  })
  @IsNumber()
  toId: number;

  @ApiProperty({
    description: 'Invoice prefix of the organizer',
    example: 'Main Hall',
  })
  @IsString()
  html: string;

  @ApiProperty({
    description: 'Next Invoice number of the organizer',
    example: '123 Main St',
  })
  @IsOptional()
  @IsString()
  notificationTime: string;

  @ApiProperty({
    description: 'Next Invoice number of the organizer',
    example: '123 Main St',
  })
  @IsOptional()
  @IsString()
  email: string;

  @ApiProperty({
    description: 'Next Invoice number of the organizer',
    example: '123 Main St',
  })
  @IsOptional()
  @IsString()
  subject: string;
}

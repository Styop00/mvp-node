import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateSuggestionDto {
  @ApiProperty({
    description: 'Suggestion game id',
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  gameId: number;

  @ApiProperty({
    description: 'Suggested date to move game',
    example: '2024-11-11',
  })
  @IsDateString()
  @IsOptional()
  date: Date;

  @ApiProperty({
    description: 'Suggested time to move game',
    example: '12:00',
  })
  @IsString()
  @IsOptional()
  time: string;

  @ApiProperty({
    description: 'Suggested court id',
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  courtId: number;

  @ApiProperty({
    description: 'Id of the user who made the suggestion',
    example: 1,
  })
  @IsNumber()
  @IsOptional()
  requestedBy: number;

  @ApiProperty({
    description: 'Id of the user who accepted the suggestion',
    example: 2,
  })
  @IsNumber()
  @IsOptional()
  acceptedBy: number;

  @ApiProperty({
    description: 'Id of the user who rejected the suggestion',
    example: 3,
  })
  @IsNumber()
  @IsOptional()
  rejectedBy: number;

  @ApiProperty({
    description: 'Id of the user who approved the suggestion',
    example: 4,
  })
  @IsNumber()
  @IsOptional()
  approvedBy: number;

  @ApiProperty({
    description: 'Requested Date',
    example: '2024-07-07',
  })
  @IsDateString()
  @IsOptional()
  requestedDate: Date;

  @ApiProperty({
    description: 'Accepted Date',
    example: '2024-08-07',
  })
  @IsDateString()
  @IsOptional()
  acceptedDate: Date;

  @ApiProperty({
    description: 'Rejected Date',
    example: '2024-08-08',
  })
  @IsDateString()
  @IsOptional()
  rejectedDate: Date;

  @ApiProperty({
    description: 'Approved Date',
    example: '2024-09-07',
  })
  @IsDateString()
  @IsOptional()
  approvedDate: Date;
}

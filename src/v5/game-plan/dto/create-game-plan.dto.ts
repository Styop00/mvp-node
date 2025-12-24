import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsInt, IsString, IsDateString } from 'class-validator';

export class CreateGamePlanDto {
  @ApiProperty({
    example: 1,
    description: 'Game Role ID associated with the game plan',
  })
  @IsOptional()
  @IsInt()
  readonly gameRoleId?: number;

  @ApiProperty({
    example: 1,
    description: 'Status ID of the game plan',
  })
  @IsOptional()
  @IsInt()
  readonly statusId?: number;

  @ApiProperty({
    example: 'Display text for the game plan',
    description: 'Display information for the game plan',
  })
  @IsOptional()
  @IsString()
  readonly display?: string;

  @ApiProperty({
    example: 1,
    description: 'User ID associated with the game plan',
  })
  @IsOptional()
  @IsInt()
  readonly userId?: number;

  @ApiProperty({
    example: 1,
    description: 'Team ID associated with the game plan',
  })
  @IsOptional()
  @IsInt()
  readonly teamId?: number;

  @ApiProperty({
    example: 1,
    description: 'Game ID associated with the game plan',
  })
  @IsOptional()
  @IsInt()
  readonly gameId?: number;

  @ApiProperty({
    example: 'responsible',
    description: 'Type of responsibility for the game plan',
  })
  @IsOptional()
  @IsString()
  readonly responsibleType?: string;

  @ApiProperty({
    example: 1,
    description: 'Responsible person ID for the game plan',
  })
  @IsOptional()
  @IsInt()
  readonly responsibleId?: number;

  @ApiProperty({
    example: 1,
    description: 'ID of the user who accepted responsibility',
  })
  @IsOptional()
  @IsInt()
  readonly responsibleAcceptedById?: number;

  @ApiProperty({
    example: '2024-11-05',
    description: 'Timestamp when responsibility was accepted',
  })
  @IsOptional()
  @IsDateString()
  readonly responsibleAcceptedTimeStamp?: string;

  @ApiProperty({
    example: 1,
    description: 'Assigned user ID for the game plan',
  })
  @IsOptional()
  @IsInt()
  readonly assignedToId?: number;

  @ApiProperty({
    example: 1,
    description: 'ID of the user who accepted the assignment',
  })
  @IsOptional()
  @IsInt()
  readonly assignedAcceptedById?: number;

  @ApiProperty({
    example: '2024-11-05',
    description: 'Timestamp when assignment was accepted',
  })
  @IsOptional()
  @IsDateString()
  readonly assignedAcceptedTimeStamp?: string;

  @ApiProperty({
    example: 100,
    description: 'Fee associated with the game plan',
  })
  @IsOptional()
  @IsInt()
  readonly fee?: number;

  @ApiProperty({
    example: 50,
    description: 'Ferry fee associated with the game plan',
  })
  @IsOptional()
  @IsInt()
  readonly ferryFee?: number;

  @ApiProperty({
    example: 30,
    description: 'Food fee associated with the game plan',
  })
  @IsOptional()
  @IsInt()
  readonly foodFee?: number;

  @ApiProperty({
    example: 200,
    description: 'Game fee associated with the game plan',
  })
  @IsOptional()
  @IsInt()
  readonly gameFee?: number;

  @ApiProperty({
    example: 20,
    description: 'Driving fee associated with the game plan',
  })
  @IsOptional()
  @IsInt()
  readonly drivingFee?: number;

  @ApiProperty({
    example: 1,
    description: 'ID of the user who changed the fee',
  })
  @IsOptional()
  @IsInt()
  readonly feeChangedBy?: number;

  @ApiProperty({
    example: 150,
    description: 'Original fee before any adjustments',
  })
  @IsOptional()
  @IsInt()
  readonly originalFee?: number;

  @ApiProperty({
    example: 1,
    description: 'Fee approval status',
  })
  @IsOptional()
  @IsInt()
  readonly feeApproved?: number;

  @ApiProperty({
    example: 250,
    description: 'Final approved fee amount',
  })
  @IsOptional()
  @IsInt()
  readonly feeFinal?: number;

  @ApiProperty({
    example: 'Adjustment for additional travel costs',
    description: 'Comment related to the fee',
  })
  @IsOptional()
  @IsString()
  readonly feeComment?: string;

  @ApiProperty({
    example: '2024-11-05T12:00:00Z',
    description: 'Timestamp when the fee was approved',
  })
  @IsOptional()
  @IsDateString()
  readonly feeApprovedByRefTimeStamp?: string;

  @ApiProperty({
    example: 1,
    description: 'ID of the user who finally approved the fee',
  })
  @IsOptional()
  @IsInt()
  readonly feeApprovedByFinal?: number;

  @ApiProperty({
    example: 1,
    description: 'Reference ID for the fee record',
  })
  @IsOptional()
  @IsInt()
  readonly feeRef?: number;
}

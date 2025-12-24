import { CreateCourtDto } from './../../../courts/dto/input/create-court.dto';
import { PartialType } from '@nestjs/mapped-types';
import { CreateVenueDto } from './create-venue.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsOptional } from 'class-validator';
import { UpdateCourtDto } from 'src/v5/courts/dto/input/update-court.dto';

export class UpdateVenueDto extends PartialType(CreateVenueDto) {
  @ApiProperty({
    description: 'Array of deleted license numbers associated with the venue',
    example: [60000001, 60000002],
    required: false,
  })
  @IsOptional()
  deletedLicenseNumbers?: number[];

  @ApiProperty({
    description: 'Array of club license numbers to associate with the venue',
    example: [60000001, 60000002],
    required: false,
  })
  @IsOptional()
  clubLicenseNumbers?: number[];

  @ApiProperty({
    description: 'Array of courts to associate with the venue',
    required: false,
  })
  @IsOptional()
  courtsCreate?: {
    createCourtDto: CreateCourtDto;
    courtRequirements: {
      courtRequirement1?: number;
      courtRequirement2?: number;
      courtRequirement3?: number;
      courtRequirement4?: number;
    };
  }[];

  @ApiProperty({
    description: 'Array of courts to associate with the venue/update',
    required: false,
  })
  @IsOptional()
  courtsUpdate?: {
    id: number;
    updateCourtDto: UpdateCourtDto;
    courtRequirements: {
      courtRequirement1?: number;
      courtRequirement2?: number;
      courtRequirement3?: number;
      courtRequirement4?: number;
    };
  }[];

  @ApiProperty({
    description: 'Array of deleted courts associated with the venue',
    required: false,
  })
  @IsOptional()
  deleteCourts?: {
    id: number;
    venueId: number;
  }[];
}

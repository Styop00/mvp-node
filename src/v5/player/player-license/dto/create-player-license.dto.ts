import { IsInt, IsString, IsDateString, IsOptional, IsNotEmpty } from 'class-validator';

export class CreatePlayerLicenseDto {
  @IsDateString()
  @IsNotEmpty()
  start: string;

  @IsDateString()
  @IsNotEmpty()
  end: string;

  @IsString()
  @IsNotEmpty()
  clubName: string;

  @IsInt()
  @IsNotEmpty()
  clubId: number;

  @IsInt()
  @IsNotEmpty()
  playerId: number;

  @IsString()
  @IsNotEmpty()
  status: string;

  @IsInt()
  @IsNotEmpty()
  seasonSportId: number;

  @IsInt()
  @IsOptional()
  identityId?: number;

  @IsInt()
  @IsOptional()
  onContract?: number;
}

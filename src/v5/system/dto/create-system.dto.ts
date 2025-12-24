import { IsInt, IsNotEmpty } from 'class-validator';

export class CreateSystemDto {
  @IsInt()
  @IsNotEmpty()
  seasonSportId: number;

  @IsInt()
  @IsNotEmpty()
  nextCoachLicense: number;
}

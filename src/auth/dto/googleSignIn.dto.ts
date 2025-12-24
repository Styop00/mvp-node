import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class GoogleSignInDto {
  @ApiProperty({
    example: 'google_api_access_token',
    description: 'access_token from google api',
    required: true,
  })
  @IsString()
  readonly accessToken: string;
}

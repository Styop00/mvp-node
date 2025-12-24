import { ApiProperty } from '@nestjs/swagger';

export class UserEntity {
  @ApiProperty({ required: false })
  declare email?: string;
  @ApiProperty({ required: false })
  declare phone?: string;
  @ApiProperty()
  declare name?: string;
  @ApiProperty()
  declare surname?: string;
  @ApiProperty({ required: false, readOnly: true })
  declare password?: string;
  @ApiProperty({ required: false, readOnly: true })
  declare secret?: string;
}

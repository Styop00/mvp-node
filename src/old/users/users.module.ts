import { Module } from '@nestjs/common';
import { UsersServiceOld } from './users.service';
import { UsersControllerOld } from './users.controller';
import { UserOld } from './users.model';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule } from '@nestjs/config';

@Module({
  providers: [UsersServiceOld],
  controllers: [UsersControllerOld],
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
    }),
    SequelizeModule.forFeature([UserOld], 'mysqlConnection'),
  ],
  exports: [UsersServiceOld],
})
export class UsersModuleOld {}

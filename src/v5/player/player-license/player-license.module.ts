import { Module, forwardRef } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { PlayerLicense } from './player-license.model';
import { PlayerLicenseService } from './player-license.service';

@Module({
  providers: [PlayerLicenseService],
  imports: [SequelizeModule.forFeature([PlayerLicense])],
  exports: [PlayerLicenseService],
})
export class PlayerLicenseModule {}

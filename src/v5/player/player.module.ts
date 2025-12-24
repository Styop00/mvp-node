import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Player } from './player.model';
import { PlayerController } from './player.controller';
import { PlayerService } from './player.service';
import { PlayerLicense } from './player-license/player-license.model';

@Module({
  providers: [PlayerService],
  controllers: [PlayerController],
  imports: [SequelizeModule.forFeature([Player, PlayerLicense])],
  exports: [PlayerService],
})
export class PlayerModule {}

import { Module } from '@nestjs/common';
import { MessagesController } from './messages.controller';
import { MessagesService } from './messages.service';
import { Message } from './messages.model';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  controllers: [MessagesController],
  providers: [MessagesService],
  imports: [SequelizeModule.forFeature([Message])],
  exports: [MessagesService],
})
export class MessagesModule {}

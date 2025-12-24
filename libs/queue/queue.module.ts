import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { QueueService } from './queue.service';
import { MailQueueProcessor } from './mail-queue.processor';
import { MailService } from 'libs/mail/mail.service';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
    }),
    ConfigModule,
    BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST,
        port: +process.env.REDIS_PORT,
      },
    }),
    BullModule.registerQueue({
      name: 'mailQueue',
    }),
  ],
  providers: [QueueService, MailQueueProcessor, MailService, ConfigService],
  exports: [QueueService],
})
export class QueueModule {}

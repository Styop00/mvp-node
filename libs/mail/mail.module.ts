import { Module } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import { MailService } from './mail.service';
import { join } from 'path';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { QueueModule } from 'libs/queue/queue.module';

@Module({
  imports: [
    MailerModule.forRootAsync({
      useFactory: async () => ({
        transport: {
          host: process.env.MAIL_HOST,
          port: 2525,
          auth: {
            user: process.env.MAIL_USERNAME,
            pass: process.env.MAIL_PASSWORD,
          },
        },
        defaults: {
          from: '"nest-modules" <modules@nestjs.com>',
        },
        template: {
          dir: join(process.cwd(), '/libs', '/mail', '/templates/'),
          adapter: new HandlebarsAdapter({}),
          options: {
            strict: true,
          },
        },
        options: {
          partials: {
            dir: join(process.cwd(), '/libs', '/mail', '/templates/partials'),
            options: {
              strict: true,
            },
          },
        },
      }),
    }),
    QueueModule,
    ConfigModule,
  ],
  providers: [MailService, ConfigService],
  exports: [MailService],
})
export class MailModule {}

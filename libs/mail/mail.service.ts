import { Inject, Injectable } from '@nestjs/common';
import { QueueService } from 'libs/queue/queue.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MailService {
  constructor(
    @Inject(ConfigService) private readonly configService: ConfigService,
    private readonly queueService: QueueService,
  ) {}

  public async sendMailCreatePassword(
    to: string,
    name: string,
    token: string,
  ): Promise<void> {
    const frontEndUrl = this.configService.get<string>('FRONTEND_URL');
    const createPasswordURL = `${frontEndUrl}/create-password?token=${token}&email=${to}`;

    await this.queueService.addMailToQueue({
      to,
      subject: 'Set Up Your New Password',
      template: './create-password',
      context: { name, createPasswordURL },
    });
  }

  public async sendMailVerifyEmail(
    to: string,
    name: string,
    token: string,
  ): Promise<void> {
    const frontEndUrl = this.configService.get<string>('FRONTEND_URL');
    const loginURL = `${frontEndUrl}/login?token=${token}`;

    await this.queueService.addMailToQueue({
      to,
      subject: 'Verify Your Account for MVP App',
      template: './verify-email',
      context: { name, loginURL },
    });
  }

  public async sendMailResetPassword(
    to: string,
    name: string,
    token: string,
  ): Promise<void> {
    const frontEndUrl = this.configService.get<string>('FRONTEND_URL');
    const resetPasswordURL = `${frontEndUrl}/reset-password?token=${token}&email=${to}`;

    await this.queueService.addMailToQueue({
      to,
      subject: 'Password Reset Request for MVP App',
      template: './reset-password',
      context: { name, resetPasswordURL },
    });
  }

  public async sendMailCongretsCoach(
    to: string,
    name: string | null | undefined,
    coachlevel: string,
    start: string,
    end: string,
  ): Promise<void> {
    await this.queueService.addMailToQueue({
      to,
      subject: 'Congratulations on Your Coaching License Renewal!',
      template: './congrets-coach',
      context: { name: name || 'Coach', coachlevel, start, end },
    });
  }
}

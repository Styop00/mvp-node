import { Processor, Process } from '@nestjs/bull';
import { Job } from 'bull';
import { MailerService } from '@nestjs-modules/mailer';
import { Logger } from '@nestjs/common';

@Processor('mailQueue')
export class MailQueueProcessor {
  private readonly logger = new Logger(MailQueueProcessor.name);

  constructor(private readonly mailerService: MailerService) {}

  @Process()
  async handleMailJob(job: Job) {
    try {
      const { to, subject, template, context } = job.data;

      await this.mailerService.sendMail({
        to,
        from: 'your-email@example.com', 
        subject,
        template,
        context,
      });

      this.logger.log(`Email sent successfully to ${to}`);
      return 'Email sent successfully';
    } catch (error) {
      this.logger.error(`Failed to send email to ${job.data.to}`, error.stack);
    }
  }
}

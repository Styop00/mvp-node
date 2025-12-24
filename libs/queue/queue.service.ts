import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';

@Injectable()
export class QueueService {
  constructor(@InjectQueue('mailQueue') private readonly mailQueue: Queue) {}

  async addMailToQueue(mailData: any) {
    await this.mailQueue.add(mailData);
  }
}

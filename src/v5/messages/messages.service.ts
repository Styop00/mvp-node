import { Injectable } from '@nestjs/common';
import { CommonService } from '../../../libs/common/common-service';
import { Message } from './messages.model';

@Injectable()
export class MessagesService extends CommonService<Message> {
  constructor() {
    super(Message);
  }
}

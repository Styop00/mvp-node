import { HttpException, HttpStatus } from '@nestjs/common';

export class ValidationException extends HttpException {
  private messages: object;

  constructor(response: object) {
    super(response, HttpStatus.BAD_REQUEST);
    this.messages = response;
  }
}

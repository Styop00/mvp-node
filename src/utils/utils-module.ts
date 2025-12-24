import { Module } from '@nestjs/common';
import { DateUtilsService } from './date/date-service';

@Module({
  providers: [DateUtilsService],
  exports: [DateUtilsService],
})
export class UtilsModule {}

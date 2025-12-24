import { Controller, HttpStatus, Query, Req } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CalendarService, EventData } from './calendar.service';
import { Get } from '@nestjs/common/decorators';
import { Game } from '../games/games.model';
import { User } from '../users/users.model';
import { Request } from 'express';

@ApiBearerAuth()
@ApiTags('Clubs')
@Controller({
  version: '5',
  path: 'calendars',
})
export class CalendarController {
  constructor(private readonly calendarService: CalendarService) {}

  @ApiOperation({
    summary: 'Get all events',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Game] })
  @Get()
  async getClubs(
    @Query() queryParams: any,
    @Req() req: Request,
  ): Promise<EventData[]> {
    return this.calendarService.getData(queryParams, req.user as User);
  }
}

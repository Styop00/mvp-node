import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  HttpStatus,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { Player } from './player.model';
import { PlayerService } from './player.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreatePlayerDto } from './dto/create-player.dto';
import { Put } from '@nestjs/common/decorators';

@ApiTags('Players')
@Controller({
  version: '5',
  path: 'players',
})
export class PlayerController {
  constructor(private readonly playerService: PlayerService) {}

  @ApiOperation({ summary: 'Create Player' })
  @ApiResponse({ status: HttpStatus.CREATED, type: Player })
  @ApiBearerAuth()
  @Post()
  async create(@Body() createPlayerDto: CreatePlayerDto): Promise<Player> {
    return await this.playerService.create(createPlayerDto);
  }

  @ApiOperation({ summary: 'Update Player jersey number' })
  @ApiResponse({ status: HttpStatus.CREATED, type: Number })
  @ApiBearerAuth()
  @Put(':id/jersey-number')
  async updateJerseyNumber(
    @Body() { jerseyNumber }: { jerseyNumber: any },
    @Param('id') id: number,
  ) {
    return await this.playerService.updateByCondition(
      {
        id: id,
      },
      {
        jerseyNumber: jerseyNumber,
      },
    );
  }

  @ApiOperation({ summary: 'Get all Players' })
  @ApiResponse({ status: HttpStatus.OK, type: [Player] })
  @Get()
  async getAllPlayers(
    @Query('orderBy', new DefaultValuePipe('id')) orderBy?: string,
    @Query('orderDirection', new DefaultValuePipe('asc'))
    orderDirection?: 'asc' | 'desc',
  ): Promise<Player[]> {
    return this.playerService.findAll(orderBy, orderDirection);
  }
}

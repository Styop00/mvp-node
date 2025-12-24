import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { GamePlan } from './game-plan.model';
import { GamePlanService } from './game-plan.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateGamePlanDto } from './dto/create-game-plan.dto';
import { UpdateGamePlanDto } from './dto/update-game-plan.dto';

@ApiTags('Game Plan')
@Controller({
  version: '5',
  path: 'game-plans',
})
export class GamePlanController {
  constructor(private readonly gamePlanService: GamePlanService) {}

  @ApiOperation({ summary: 'Create Game plan' })
  @ApiResponse({ status: HttpStatus.CREATED, type: GamePlan })
  @ApiBearerAuth()
  @Post()
  async create(
    @Body() createGamePlanDto: CreateGamePlanDto,
  ): Promise<GamePlan> {
    return await this.gamePlanService.create(createGamePlanDto);
  }

  @ApiOperation({ summary: 'Get all Game plans' })
  @ApiResponse({ status: HttpStatus.OK, type: [GamePlan] })
  @Get()
  async finAll(
    @Query('orderBy', new DefaultValuePipe('id')) orderBy?: string,
    @Query('orderDirection', new DefaultValuePipe('asc'))
    orderDirection?: 'asc' | 'desc',
  ): Promise<GamePlan[]> {
    return this.gamePlanService.findAll(orderBy, orderDirection);
  }

  @ApiOperation({ summary: 'Edit a Game plan record' })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the Game plan record',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateGamePlanDto: UpdateGamePlanDto,
  ) {
    return await this.gamePlanService.update(id, updateGamePlanDto);
  }
}

import { Body, Controller, HttpStatus, Post } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { GamePenaltiesService } from './game-penalties.service';
import { GamePenalty } from './game-penalties.model';
import { CreateGamePenaltyDto } from './dto/input/create-game-penalty.dto';

@ApiBearerAuth()
@ApiTags('Games Penalty')
@Controller({
  version: '5',
  path: 'game-penalties',
})
export class GamePenaltiesController {
  constructor(private readonly gamePenaltiesService: GamePenaltiesService) {}

  @ApiOperation({ summary: 'Create or update game penalty' })
  @ApiResponse({ status: HttpStatus.CREATED, type: GamePenalty })
  @Post()
  async updateOrCreate(@Body() createGamePenaltyDto: CreateGamePenaltyDto) {
    const penalty = await this.gamePenaltiesService.findOne({
      where: {
        gameId: createGamePenaltyDto.gameId,
        side: createGamePenaltyDto.side,
        number: createGamePenaltyDto.number,
      },
    });
    if (penalty) {
      penalty.value = createGamePenaltyDto.value;
      await penalty.save();
      return await penalty.reload();
    }
    return await this.gamePenaltiesService.create(createGamePenaltyDto);
  }
}

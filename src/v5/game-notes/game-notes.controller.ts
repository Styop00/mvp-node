import { Body, Controller, HttpStatus, Param, Post, Req } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateGameNoteDto } from './dto/input/create-game-note.dto';
import { GameNotesService } from './game-notes.service';
import { GameNote } from './game-notes.model';
import { Request } from 'express';
import { User } from '../users/users.model';
import { Delete } from '@nestjs/common/decorators';

@ApiBearerAuth()
@ApiTags('Game Notes')
@Controller({
  version: '5',
  path: 'game-notes',
})
export class GameNotesController {
  constructor(private readonly gameNotesService: GameNotesService) {}

  @ApiOperation({ summary: 'Create game note' })
  @ApiResponse({ status: HttpStatus.CREATED, type: GameNote })
  @Post()
  async create(
    @Body() createGameNoteDto: CreateGameNoteDto,
    @Req() req: Request,
  ) {
    const user = req.user as User;
    const note = await this.gameNotesService.findOne({
      where: {
        gameId: createGameNoteDto.gameId,
        userId: user.id,
      },
    });
    if (note) {
      note.text = createGameNoteDto.text;
      await note.save();
      return await note.reload();
    }
    return await this.gameNotesService.create({
      ...createGameNoteDto,
      userId: user.id,
    });
  }

  @ApiOperation({ summary: 'Delete game note' })
  @ApiResponse({ status: HttpStatus.CREATED, type: Number })
  @Delete(':id')
  async delete(@Param('id') id: number) {
    return await this.gameNotesService.delete(id);
  }
}

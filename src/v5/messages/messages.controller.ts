import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  HttpStatus,
  NotFoundException,
  BadRequestException,
  UploadedFiles,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { MessagesService } from './messages.service';
import { Message } from './messages.model';
import { CreateMessageDto } from './dto/input/create-message.dto';
import { UpdateMessageDto } from './dto/input/update-message.dto';
import { UseInterceptors } from '@nestjs/common/decorators';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { MessageAttachment } from './message-attachments.module';
import { Op } from 'sequelize';
import { UserSeasonSport } from '../user-season-sports/user-season-sports.model';

@ApiTags('Messages')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'messages',
})
export class MessagesController {
  constructor(private readonly messageService: MessagesService) {}

  @ApiOperation({
    summary: 'Create a new message',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: Message })
  @Post()
  @UseInterceptors(
    AnyFilesInterceptor({
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const random = Math.random().toString(36).substring(2, 12);

          const extension = extname(file.originalname);

          const fileName = `attachment-${random}${extension}`;

          cb(null, fileName);
        },
      }),
      limits: {
        files: 3,
      },
    }),
  )
  async create(
    @UploadedFiles() files: Express.Multer.File[],
    @Body() createMessageDto: CreateMessageDto,
  ) {
    try {
      const message = await this.messageService.create(createMessageDto);
      if (files.length) {
        const attachments = [];
        files.forEach((file) => {
          attachments.push({
            messageId: message.id,
            filePath: file.filename,
          });
        });
        await MessageAttachment.bulkCreate(attachments);
      }
      return message;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @ApiOperation({
    summary: 'Get all messages',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Message] })
  @Get()
  async getAll() {
    return this.messageService.findAll();
  }

  @ApiOperation({
    summary: 'Get all messages',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Message] })
  @Get('counts')
  async getMessagesCount(@Query() data: any) {
    const userIds = await UserSeasonSport.findAll({
      where: {
        seasonSportId: data.seasonSportId,
      },
      attributes: ['userId'],
    });
    return await Message.count({
      where: {
        typeId: { [Op.in]: [2, 5] },
        userId: {
          [Op.in]: userIds.map(
            (userSeasonSport: UserSeasonSport) => userSeasonSport.userId,
          ),
        },
      },
    });
  }

  @ApiOperation({
    summary: 'Get a message by ID',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Message })
  @ApiParam({
    name: 'id',
    description: 'The ID of the message',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<object> {
    const message = await this.messageService.findOne({ where: { id } });
    if (message) {
      return message;
    }
    throw new NotFoundException('Message not found');
  }

  @ApiOperation({
    summary: 'Update a message',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Message })
  @ApiParam({
    name: 'id',
    description: 'The ID of the message',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateMessageDto: UpdateMessageDto,
  ): Promise<boolean> {
    try {
      const updatedMessage = await this.messageService.update(
        id,
        updateMessageDto,
      );
      if (!updatedMessage) {
        throw new NotFoundException('Message not found');
      }
      return updatedMessage;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @ApiOperation({
    summary: 'Delete a message',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the message',
    example: '1',
  })
  @Delete(':id')
  async remove(@Param('id') id: number) {
    const deleted = await this.messageService.delete(id);
    if (!deleted) {
      throw new NotFoundException('Message not found');
    }
    return deleted;
  }
}

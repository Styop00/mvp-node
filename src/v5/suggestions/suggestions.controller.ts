import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { SuggestionsService } from './suggestions.service';
import { Suggestion } from './suggestions.model';
import { CreateSuggestionDto } from './dto/input/create-suggestion.dto';
import { UpdateSuggestionDto } from './dto/input/update-suggestion.dto';

@ApiTags('Suggestion')
@ApiBearerAuth()
@Controller({
  version: '5',
  path: 'suggestions',
})
export class SuggestionsController {
  constructor(private readonly suggestionsService: SuggestionsService) {}

  @ApiOperation({
    summary: 'Create suggestion',
  })
  @ApiResponse({ status: HttpStatus.CREATED, type: Suggestion })
  @Post()
  create(
    @Body()
    createSuggestionDto: CreateSuggestionDto,
  ) {
    return this.suggestionsService.create(createSuggestionDto);
  }

  @ApiOperation({
    summary: 'Get all suggestion',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [Suggestion] })
  @Get()
  getAll(@Query() queryParams: any): Promise<Suggestion[]> {
    const { orderBy, orderDirection, ...query } = queryParams;

    const order = [];
    order.push([orderBy ?? 'id', orderDirection ?? 'ASC']);

    return this.suggestionsService.findAll({
      where: {
        ...query,
      },
      order: order,
    });
  }

  @ApiOperation({
    summary: 'Delete suggestion',
  })
  @ApiResponse({ status: HttpStatus.OK })
  @ApiParam({
    name: 'id',
    description: 'The ID of the suggestion',
    example: '1',
  })
  @Delete(':id')
  destroy(@Param('id') id: number) {
    return this.suggestionsService.delete(id);
  }

  @ApiOperation({
    summary: 'Get suggestion by id',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Suggestion })
  @ApiParam({
    name: 'id',
    description: 'The ID of the suggestion',
    example: '1',
  })
  @Get(':id')
  async getById(@Param('id') id: number): Promise<Suggestion> {
    const suggestion = await this.suggestionsService.findOne({
      where: { id },
    });
    if (suggestion) {
      return suggestion;
    }
    throw new NotFoundException('Suggestion not found');
  }

  @ApiOperation({
    summary: 'Update suggestion data',
  })
  @ApiResponse({ status: HttpStatus.OK, type: Number })
  @ApiParam({
    name: 'id',
    description: 'The ID of the suggestion',
    example: '1',
  })
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body()
    updateSuggestionDto: UpdateSuggestionDto,
  ) {
    return await this.suggestionsService.update(id, updateSuggestionDto);
  }
}

import { Module } from '@nestjs/common';
import { SuggestionsService } from './suggestions.service';
import { SuggestionsController } from './suggestions.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Suggestion } from './suggestions.model';

@Module({
  providers: [SuggestionsService],
  controllers: [SuggestionsController],
  imports: [SequelizeModule.forFeature([Suggestion])],
  exports: [SuggestionsService],
})
export class SuggestionsModule {}

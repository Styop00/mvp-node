import { PartialType } from '@nestjs/mapped-types';
import { CreateGameNoteDto } from './create-game-note.dto';

export class UpdateGameNoteDto extends PartialType(CreateGameNoteDto) {}

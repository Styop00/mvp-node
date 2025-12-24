import { Module, forwardRef } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Referee } from './referee.model';
import { RefereeController } from './referee.controller';
import { RefereeService } from './referee.service';
import { PersonModule } from '../person/person.module';
import { UsersModule } from '../users/users.module';

@Module({
  providers: [RefereeService],
  controllers: [RefereeController],
  imports: [
    SequelizeModule.forFeature([Referee]),
    UsersModule,
    forwardRef(() => PersonModule),
  ],
  exports: [RefereeService],
})
export class RefereeModule {}

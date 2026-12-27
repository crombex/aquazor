import { forwardRef, Module } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { AuthGuardModule } from '../guards/auth-guard.module';
import { GameModule } from '../game/game.module';

@Module({
  imports: [forwardRef(() => AuthGuardModule), forwardRef(() => GameModule)],
  controllers: [UsersController],
  providers: [UsersRepository, UsersService],
  exports: [UsersService],
})
export class UsersModule {}

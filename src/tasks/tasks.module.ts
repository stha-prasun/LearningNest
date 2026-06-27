import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { Task } from './task.entity';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Task]), // registers Task repository
    AuthModule, // gives access to JwtStrategy + PassportModule
  ],
  providers: [TasksService],
  controllers: [TasksController],
})
export class TasksModule {}

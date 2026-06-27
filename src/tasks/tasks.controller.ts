import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { GetUser } from '../auth/decorators/get-user.decorator';
import { User } from '../auth/user.entity';

@Controller('tasks')
@UseGuards(JwtAuthGuard) // protects ALL routes in this controller
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get() // GET /tasks
  getAllTasks(@GetUser() user: User) {
    return this.tasksService.getAllTasks(user);
  }

  @Get(':id') // GET /tasks/:id
  getTaskById(@Param('id') id: string, @GetUser() user: User) {
    return this.tasksService.getTaskById(id, user);
  }

  @Post() // POST /tasks
  createTask(@Body() dto: CreateTaskDto, @GetUser() user: User) {
    return this.tasksService.createTask(dto, user);
  }

  @Patch(':id') // PATCH /tasks/:id
  updateTask(
    @Param('id') id: string,
    @Body() dto: UpdateTaskDto,
    @GetUser() user: User,
  ) {
    return this.tasksService.updateTask(id, dto, user);
  }

  @Delete(':id') // DELETE /tasks/:id
  deleteTask(@Param('id') id: string, @GetUser() user: User) {
    return this.tasksService.deleteTask(id, user);
  }
}

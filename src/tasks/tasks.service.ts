import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { User } from '../auth/user.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  // GET all tasks — only returns tasks belonging to this user
  async getAllTasks(user: User): Promise<Task[]> {
    return this.taskRepository.find({
      where: { userId: user.id },
    });
  }

  // GET single task by id
  async getTaskById(id: string, user: User): Promise<Task> {
    const task = await this.taskRepository.findOne({
      where: { id },
    });

    if (!task) throw new NotFoundException(`Task with id "${id}" not found`);

    // Ownership check — is this task yours?
    if (task.userId !== user.id) {
      throw new ForbiddenException('You do not have access to this task');
    }

    return task;
  }

  // POST create task
  async createTask(dto: CreateTaskDto, user: User): Promise<Task> {
    const task = this.taskRepository.create({
      ...dto,
      userId: user.id, // stamp the creator's id
      user,
    });
    return this.taskRepository.save(task);
  }

  // PATCH update task
  async updateTask(id: string, dto: UpdateTaskDto, user: User): Promise<Task> {
    // reuse getTaskById — it already checks existence AND ownership
    const task = await this.getTaskById(id, user);

    // Merge only the fields that were sent
    Object.assign(task, dto);

    return this.taskRepository.save(task);
  }

  // DELETE task
  async deleteTask(id: string, user: User): Promise<{ message: string }> {
    const task = await this.getTaskById(id, user);

    await this.taskRepository.remove(task);

    return { message: 'Task deleted successfully' };
  }
}

import type { Task } from '../generated/prisma';
import type { TaskRepository } from '../repositories/task-repository';
import type { UserRepository } from '../repositories/user-repository';
import { ForbiddenError } from './error/http-mapper-error';

interface CreateTaskRequest {
  title: string;
  description: string;
  userId: string;
}
interface CreateTaskResponse {
  task: Task;
}

export class CreateTaskServices {
  constructor(
    private taskRepository: TaskRepository,
    private userRepository: UserRepository
  ) {}

  async execute({
    title,
    description,
    userId,
  }: CreateTaskRequest): Promise<CreateTaskResponse> {
    const user = await this.userRepository.findId(userId);
    if (!user) {
      throw new ForbiddenError('Invalid Id');
    }
    const task = await this.taskRepository.create({
      title,
      description,
      userId,
    });
    return { task };
  }
}

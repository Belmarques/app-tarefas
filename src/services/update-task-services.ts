import type { Task } from '../generated/prisma';
import type { TaskRepository } from '../repositories/task-repository';
import { UnauthorizedError } from './error/http-mapper-error';

interface UpdateTaskRequest {
  userId: string;
  id: string;
  title: string;
  description: string;
}
interface UpdateTaskResponse {
  task: Task;
}

export class UpdateTaskServices {
  constructor(private taskRepository: TaskRepository) {}

  async execute({
    userId,
    id,
    description,
    title,
  }: UpdateTaskRequest): Promise<UpdateTaskResponse> {
    const userTask = await this.taskRepository.findTaskUser(id, userId);
    if (!userTask) {
      throw new UnauthorizedError('Task not found or not Autorization');
    }
    const task = await this.taskRepository.updatedTask(title, description, id);
    return { task };
  }
}

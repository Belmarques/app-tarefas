import type { TaskRepository } from '../repositories/task-repository';
import { UnauthorizedError } from './error/http-mapper-error';

interface DeleteTaskRequest {
  userId: string;
  id: string;
}
interface DeleteTaskResponse {
  message: string;
}

export class DeleteTaskServices {
  constructor(private taskRepository: TaskRepository) {}

  async execute({
    userId,
    id,
  }: DeleteTaskRequest): Promise<DeleteTaskResponse> {
    const task = await this.taskRepository.findTaskUser(id, userId);
    if (!task) {
      throw new UnauthorizedError('Task not found or Not Autorized');
    }

    await this.taskRepository.delete(id);
    return { message: 'Task deleted' };
  }
}

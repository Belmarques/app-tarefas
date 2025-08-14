import type { Task } from '../generated/prisma';
import type { TaskRepository } from '../repositories/task-repository';
import { NotFoundError } from './error/http-mapper-error';

interface TaskRequest {
  id: string;
}
interface TaskResponse {
  tasks: Task;
}

export class GetTaskIdServices {
  constructor(private taskRepository: TaskRepository) {}

  async execute({ id }: TaskRequest): Promise<TaskResponse> {
    const tasks = await this.taskRepository.findTaskId(id);
    if (!tasks) {
      throw new NotFoundError('Task not Found');
    }
    return { tasks };
  }
}

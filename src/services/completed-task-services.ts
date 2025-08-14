import type { Task } from '../generated/prisma';
import type { TaskRepository } from '../repositories/task-repository';

interface UpdateTaskStatusRequest {
  userId: string;
  status: 'COMPLETED' | 'INCOMPLETE' | 'PENDING';
  id: string;
}
interface UpdateTaskStatusResponse {
  task: Task;
}

export class UpdateTaskStatusServices {
  constructor(private taskRepository: TaskRepository) {}

  async execute({
    userId,
    status,
    id,
  }: UpdateTaskStatusRequest): Promise<UpdateTaskStatusResponse> {
    const updateTaskStatus = await this.taskRepository.save({
      id,
      userId,
      status,
    });
    return { task: updateTaskStatus };
  }
}

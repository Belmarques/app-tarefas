import type { Task } from '../generated/prisma';
import type { TaskRepository } from '../repositories/task-repository';

interface TaskRequest {
  userId: string;
  status?: 'COMPLETED' | 'INCOMPLETE' | 'PENDING';
  search?: string;
  startDate?: Date;
  page: number;
}
interface TaskResponse {
  tasks: Task[];
}

export class GetTaskServices {
  constructor(private taskRepository: TaskRepository) {}

  async execute({
    userId,
    search,
    startDate,
    status,
    page,
  }: TaskRequest): Promise<TaskResponse> {
    const tasks = await this.taskRepository.findUserTask({
      userId,
      search,
      startDate,
      status,
      page,
    });
    return { tasks };
  }
}

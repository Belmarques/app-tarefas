export interface UpdateTaskParams {
  id: string;
  userId: string;
  status: 'COMPLETED' | 'INCOMPLETE' | 'PENDING';
}

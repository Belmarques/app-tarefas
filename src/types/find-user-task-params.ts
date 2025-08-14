export interface FindUserTaskParams {
  userId: string;
  status?: 'COMPLETED' | 'INCOMPLETE' | 'PENDING';
  search?: string;
  startDate?: Date;
  endDate?: Date;
  page: number;
}

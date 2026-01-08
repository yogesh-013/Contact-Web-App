
export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  message?: string;
  createdAt: number;
  aiInsight?: string;
}

export type SortField = 'name' | 'createdAt';
export type SortOrder = 'asc' | 'desc';

export interface ToastState {
  message: string;
  type: 'success' | 'error' | 'info';
  visible: boolean;
}

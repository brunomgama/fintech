export interface Category {
    id: string;
    name: string;
    icon: string;
    color: string;
    user_id?: string | null;
    type?: 'income' | 'expense' | null;
    created_at: string;
  }
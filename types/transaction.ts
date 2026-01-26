import { Category } from "./category";

export interface Transaction {
  id: string;
  user_id: string;
  account_id: string;
  category_id: string;
  title: string;
  amount: number;
  date: string;
  created_at: string;
  category?: Category;
}
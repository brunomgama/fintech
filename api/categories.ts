import { supabase } from "@/lib/supabase";
import { Category } from "@/types/category";

const TABLE_NAME = 'categories';

export const fetchCategories = async (): Promise<Category[]> => {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select('*')
    .order('name', { ascending: true });

  if (error) throw error;
  return data || [];
};
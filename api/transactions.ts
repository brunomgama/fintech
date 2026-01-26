import { supabase } from "@/lib/supabase";
import { Transaction } from "@/types/transaction";

// 1. Fetch List (with Categories Joined)
export const fetchTransactions = async (accountId?: string, search?: string) => {
  let query = supabase
    .from('transactions')
    .select(`
      *,
      category:categories ( id, name, icon, color, type )
    `)
    .order('date', { ascending: false });

  if (accountId && accountId !== 'all') {
    query = query.eq('account_id', accountId);
  }

  if (search) {
    query = query.ilike('title', `%${search}%`);
  }

  const { data, error } = await query;
  if (error) throw error;
  
  return data as Transaction[];
};

// 2. Get Single Transaction (For Editing)
export const getTransactionById = async (id: string): Promise<Transaction> => {
  const { data, error } = await supabase
    .from('transactions')
    .select(`*, category:categories(*)`)
    .eq('id', id)
    .single();

  if (error) throw error;
  return data as Transaction;
};

// 3. Create
export const createTransaction = async (transaction: any) => {
  const { error } = await supabase.from('transactions').insert(transaction);
  if (error) throw error;
};

// 4. Update
export const updateTransaction = async (id: string, updates: any) => {
  const { error } = await supabase.from('transactions').update(updates).eq('id', id);
  if (error) throw error;
};

// 5. Delete
export const deleteTransaction = async (id: string) => {
  const { error } = await supabase.from('transactions').delete().eq('id', id);
  if (error) throw error;
};
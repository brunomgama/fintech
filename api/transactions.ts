import { supabase } from "@/lib/supabase";
import { Transaction } from "@/types/transaction";

const TABLE_NAME = 'transactions';

//***************** *************** *****************//
//***************** CRUD OPERATIONS *****************//
//***************** *************** *****************//
export const fetchTransactions = async (accountId?: string, search?: string) => {
  let query = supabase
    .from(TABLE_NAME)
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

export const getTransactionById = async (id: string): Promise<Transaction> => {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select(`*, category:categories(*)`)
    .eq('id', id)
    .single();

  if (error) throw error;
  return data as Transaction;
};

export const createTransaction = async (transaction: any) => {
  const { error } = await supabase.from(TABLE_NAME).insert(transaction);
  if (error) throw error;
};

export const updateTransaction = async (id: string, updates: any) => {
  const { error } = await supabase.from(TABLE_NAME).update(updates).eq('id', id);
  if (error) throw error;
};

export const deleteTransaction = async (id: string) => {
  const { error } = await supabase.from(TABLE_NAME).delete().eq('id', id);
  if (error) throw error;
};

//***************** **************** *****************//
//***************** EXTRA OPERATIONS *****************//
//***************** **************** *****************//
export const fetchLastTransactions = async (limit: number) => {
  let query = supabase
    .from(TABLE_NAME)
    .select(`
      *,
      category:categories ( id, name, icon, color, type )
    `)
    .order('date', { ascending: false })
    .limit(limit);

  const { data, error } = await query;
  if (error) throw error;
  
  return data as Transaction[];
};
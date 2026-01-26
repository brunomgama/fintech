import { supabase } from "@/lib/supabase";
import { Account } from "@/types/account";

const TABLE_NAME = 'accounts';

//***************** *************** *****************//
//***************** CRUD OPERATIONS *****************//
//***************** *************** *****************//
export const fetchAccounts = async (): Promise<Account[]> => {
  const { data, error } = await supabase
    .from(TABLE_NAME).select('*').order('created_at', { ascending: true });

  if (error) throw error;

  return data as Account[];
};

export const getAccountById = async (id: string): Promise<Account> => {
  const { data, error } = await supabase
    .from(TABLE_NAME).select('*').eq('id', id).single();

  if (error) throw error;

  return data as Account;
};

export const createAccount = async (account: Omit<Account, 'id' | 'created_at'>) => {
  const { data, error } = await supabase
    .from(TABLE_NAME).insert(account).select().single();

  if (error) throw error;
  
  return data;
};

export const updateAccount = async (id: string, updates: Partial<Account>) => {
  const { data, error } = await supabase
    .from(TABLE_NAME).update(updates).eq('id', id).select().single();

  if (error) throw error;

  return data;
};

export const deleteAccount = async (id: string) => {
  const { error } = await supabase
    .from(TABLE_NAME).delete().eq('id', id);

  if (error) throw error;
};

//***************** **************** *****************//
//***************** EXTRA OPERATIONS *****************//
//***************** **************** *****************//
export const getNetWorth = async (userId: string) => {
  const { data, error } = await supabase
    .from(TABLE_NAME).select('balance').eq('user_id', userId);

  if (error) throw error;

  return data.reduce((acc, account) => acc + (account.balance || 0), 0);
};
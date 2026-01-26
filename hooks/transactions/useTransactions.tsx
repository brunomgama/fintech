import { fetchAccounts } from "@/api/account";
import { fetchTransactions } from "@/api/transactions";
import { Account } from "@/types/account";
import { Transaction } from "@/types/transaction";
import { useCallback, useEffect, useState } from "react";
import { useDebounce } from "./useDebounce";

export function useTransactions() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedAccount, setSelectedAccount] = useState("all");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    fetchAccounts()
        .then(setAccounts)
        .catch(console.error);
  }, []);

  const loadTransactions = useCallback(async () => {
    try {
      const data = await fetchTransactions(selectedAccount, debouncedSearch);
      setTransactions(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [selectedAccount, debouncedSearch]);

  useEffect(() => {
    setLoading(true);
    loadTransactions();
  }, [loadTransactions]);

  const refresh = () => {
    setRefreshing(true);
    loadTransactions();
  };

  return {
    accounts,
    transactions,
    loading,
    refreshing,
    refresh,
    search,
    setSearch,
    selectedAccount,
    setSelectedAccount
  };
}
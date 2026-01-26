import { fetchLastTransactions } from "@/api/transactions";
import { formatDate } from "@/components/CommonConverters";
import { Transaction } from "@/types/transaction";
import { useEffect, useState } from "react";

export function useTransactionTicker(limit: number = 10) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    fetchLastTransactions(limit)
      .then(setTransactions)
      .catch((e) => console.error("Ticker Error:", e))
      .finally(() => setLoading(false));
  }, [limit]);

  const hasNext = index < transactions.length - 1;
  const hasPrev = index > 0;

  const showNext = () => {
    if (hasNext) {
      setDirection(1);
      setIndex((prev) => prev + 1);
    }
  };

  const showPrev = () => {
    if (hasPrev) {
      setDirection(-1);
      setIndex((prev) => prev - 1);
    }
  };

  const currentItem = transactions[index];

  // Helper: Format Date
  const formattedDate = currentItem ? formatDate(currentItem.date) : "";

  return {
    transactions,
    loading,
    index,
    direction,
    currentItem,
    formattedDate,
    hasNext,
    hasPrev,
    showNext,
    showPrev,
  };
}


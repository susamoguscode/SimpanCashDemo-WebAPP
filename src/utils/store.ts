import { useState, useEffect, useCallback } from 'react';
import {
  Transaction,
  TransactionInput,
  getAllTransactions,
  insertTransaction,
  updateTransaction,
  deleteTransaction,
  getSummary,
} from '../db';

interface Summary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

export function useTransactionStore() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<Summary>({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
  });
  const [loading, setLoading] = useState(false);

  const loadTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllTransactions('DESC');
      setTransactions(data);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadSummary = useCallback(
    async (startDate?: string, endDate?: string) => {
      const data = await getSummary(startDate, endDate);
      setSummary(data);
    },
    []
  );

  const addTransaction = useCallback(async (input: TransactionInput) => {
    const tx = await insertTransaction(input);
    setTransactions((prev) => [tx, ...prev]);
    return tx;
  }, []);

  const editTransaction = useCallback(
    async (id: string, updates: Partial<TransactionInput>) => {
      await updateTransaction(id, updates);
      setTransactions((prev) =>
        prev.map((t) =>
          t.id === id
            ? { ...t, ...updates, updated_at: new Date().toISOString() }
            : t
        )
      );
    },
    []
  );

  const removeTransaction = useCallback(async (id: string) => {
    await deleteTransaction(id);
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    loadTransactions();
    loadSummary();
  }, []);

  return {
    transactions,
    summary,
    loading,
    loadTransactions,
    loadSummary,
    addTransaction,
    editTransaction,
    removeTransaction,
  };
}

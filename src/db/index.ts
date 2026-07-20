import { openDB, IDBPDatabase } from 'idb';

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  transaction_date: string;
  description: string | null;
  raw_input: string | null;
  created_at: string;
  updated_at: string;
}

export type TransactionInput = Omit<Transaction, 'id' | 'created_at' | 'updated_at'>;

export interface MonthlySummary {
  month: number;
  income: number;
  expense: number;
  balance: number;
}

const DB_NAME = 'simpancash';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDb(): Promise<IDBPDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('transactions')) {
        const store = db.createObjectStore('transactions', { keyPath: 'id' });
        store.createIndex('transaction_date', 'transaction_date');
        store.createIndex('type', 'type');
        store.createIndex('type_date', ['type', 'transaction_date']);
      }
    },
  });
  return dbPromise;
}

function uuid(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function nowISO(): string {
  return new Date().toISOString();
}

export async function insertTransaction(input: TransactionInput): Promise<Transaction> {
  const db = await getDb();
  const tx: Transaction = {
    id: uuid(),
    ...input,
    created_at: nowISO(),
    updated_at: nowISO(),
  };
  await db.add('transactions', tx);
  return tx;
}

export async function getAllTransactions(
  order: 'ASC' | 'DESC' = 'DESC'
): Promise<Transaction[]> {
  const db = await getDb();
  const index = await db.transaction('transactions').store.index('transaction_date');
  let cursor = await index.openCursor(null, order === 'DESC' ? 'prev' : 'next');
  const results: Transaction[] = [];
  while (cursor) {
    results.push(cursor.value);
    cursor = await cursor.continue();
  }
  return results;
}

export async function getTransactionById(id: string): Promise<Transaction | null> {
  const db = await getDb();
  return (await db.get('transactions', id)) ?? null;
}

export async function updateTransaction(
  id: string,
  updates: Partial<TransactionInput>
): Promise<void> {
  const db = await getDb();
  const existing = await db.get('transactions', id);
  if (!existing) return;
  await db.put('transactions', {
    ...existing,
    ...updates,
    updated_at: nowISO(),
  });
}

export async function deleteTransaction(id: string): Promise<void> {
  const db = await getDb();
  await db.delete('transactions', id);
}

export async function getSummary(startDate?: string, endDate?: string): Promise<{
  totalIncome: number;
  totalExpense: number;
  balance: number;
}> {
  const all = await getAllTransactions('ASC');
  let filtered = all;
  if (startDate) {
    filtered = filtered.filter((t) => t.transaction_date >= startDate);
  }
  if (endDate) {
    filtered = filtered.filter((t) => t.transaction_date <= endDate);
  }
  const totalIncome = filtered
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0);
  const totalExpense = filtered
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0);
  return { totalIncome, totalExpense, balance: totalIncome - totalExpense };
}

export async function getMonthlySummaries(year: number): Promise<MonthlySummary[]> {
  const all = await getAllTransactions('ASC');
  const prefix = `${year}-`;
  const yearly = all.filter((t) => t.transaction_date.startsWith(prefix));
  const summaries: MonthlySummary[] = [];
  for (let m = 1; m <= 12; m++) {
    const ms = m.toString().padStart(2, '0');
    const monthTx = yearly.filter((t) => t.transaction_date.startsWith(`${prefix}${ms}`));
    const income = monthTx
      .filter((t) => t.type === 'income')
      .reduce((s, t) => s + t.amount, 0);
    const expense = monthTx
      .filter((t) => t.type === 'expense')
      .reduce((s, t) => s + t.amount, 0);
    summaries.push({ month: m, income, expense, balance: income - expense });
  }
  return summaries;
}

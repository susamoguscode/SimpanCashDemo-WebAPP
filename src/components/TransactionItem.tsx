import React from 'react';
import { Transaction } from '../db';
import { formatRupiah } from '../utils/currency';

interface Props {
  transaction: Transaction;
  onPress: (t: Transaction) => void;
}

const categoryLabels: Record<string, string> = {
  gaji: 'Gaji',
  bonus_hadiah: 'Bonus/Hadiah',
  pemasukan_lain: 'Pemasukan Lain',
  pengeluaran_wajib: 'Pengeluaran Wajib',
  makanan_minuman: 'Makanan & Minuman',
  entertainment: 'Entertainment',
  pengeluaran_lain: 'Pengeluaran Lain',
};

export default function TransactionItem({ transaction, onPress }: Props) {
  const isIncome = transaction.type === 'income';
  const date = new Date(transaction.transaction_date);
  const dateStr = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
  const timeStr = `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;

  return (
    <div style={styles.container} onClick={() => onPress(transaction)}>
      <div style={styles.left}>
        <div style={{ ...styles.dot, backgroundColor: isIncome ? '#059669' : '#DC2626' }} />
        <div style={styles.info}>
          <div style={styles.description}>
            {transaction.description || '(tanpa deskripsi)'}
          </div>
          <div style={styles.meta}>
            {categoryLabels[transaction.category] || transaction.category} &middot; {dateStr} {timeStr}
          </div>
        </div>
      </div>
      <div style={{ ...styles.amount, color: isIncome ? '#059669' : '#DC2626' }}>
        {isIncome ? '+' : '-'}
        {formatRupiah(transaction.amount)}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 16px',
    borderBottom: '1px solid #E5E7EB',
    cursor: 'pointer',
  },
  left: { display: 'flex', alignItems: 'center', flex: 1, marginRight: 12 },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 12, flexShrink: 0 },
  info: { flex: 1 },
  description: { fontSize: 15, color: '#111827', fontWeight: 500 },
  meta: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  amount: { fontSize: 15, fontWeight: 700, whiteSpace: 'nowrap' },
};

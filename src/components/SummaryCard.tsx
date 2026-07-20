import React from 'react';
import { formatRupiah } from '../utils/currency';

interface Props {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  period?: string;
}

export default function SummaryCard({ totalIncome, totalExpense, balance, period }: Props) {
  return (
    <div style={styles.card}>
      {period && <div style={styles.period}>{period}</div>}
      <div style={styles.row}>
        <div style={styles.item}>
          <div style={styles.label}>Pemasukan</div>
          <div style={{ ...styles.value, color: '#059669' }}>{formatRupiah(totalIncome)}</div>
        </div>
        <div style={styles.divider} />
        <div style={styles.item}>
          <div style={styles.label}>Pengeluaran</div>
          <div style={{ ...styles.value, color: '#DC2626' }}>{formatRupiah(totalExpense)}</div>
        </div>
      </div>
      <div style={styles.balanceRow}>
        <div style={styles.balanceLabel}>Saldo</div>
        <div
          style={{
            ...styles.balanceValue,
            color: balance >= 0 ? '#059669' : '#DC2626',
          }}
        >
          {formatRupiah(balance)}
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    margin: '8px 16px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
  },
  period: { fontSize: 13, color: '#6B7280', marginBottom: 8, textAlign: 'center' },
  row: { display: 'flex', alignItems: 'center' },
  item: { flex: 1, textAlign: 'center' },
  divider: { width: 1, height: 40, backgroundColor: '#E5E7EB' },
  label: { fontSize: 12, color: '#6B7280', marginBottom: 4 },
  value: { fontSize: 16, fontWeight: 700 },
  balanceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTop: '1px solid #E5E7EB',
  },
  balanceLabel: { fontSize: 14, fontWeight: 600, color: '#374151' },
  balanceValue: { fontSize: 18, fontWeight: 800 },
};

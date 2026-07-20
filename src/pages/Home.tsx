import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTransactionStore } from '../utils/store';
import TransactionItem from '../components/TransactionItem';
import SummaryCard from '../components/SummaryCard';

export default function Home() {
  const navigate = useNavigate();
  const { transactions, summary, loading, loadTransactions, loadSummary } =
    useTransactionStore();

  useEffect(() => {
    loadTransactions();
    loadSummary();
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.scroll}>
        <SummaryCard
          totalIncome={summary.totalIncome}
          totalExpense={summary.totalExpense}
          balance={summary.balance}
          period="Semua Waktu"
        />
        <button onClick={() => navigate('/add')} style={styles.addBtn}>
          + Tambah Transaksi
        </button>
        <button onClick={() => navigate('/dashboard')} style={styles.dashboardBtn}>
          Lihat Dashboard
        </button>
        <div style={styles.sectionHeader}>
          <div style={styles.sectionTitle}>Riwayat Transaksi</div>
        </div>
        {loading && <div style={styles.loading}>Memuat...</div>}
        {!loading && transactions.length === 0 && (
          <div style={styles.empty}>
            <div style={styles.emptyText}>Belum ada transaksi</div>
            <div style={styles.emptySub}>
              Tap "+ Tambah Transaksi" untuk memulai
            </div>
          </div>
        )}
        {transactions.map((t) => (
          <TransactionItem
            key={t.id}
            transaction={t}
            onPress={(tx) => navigate(`/edit/${tx.id}`)}
          />
        ))}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    minHeight: '100vh',
  },
  scroll: { paddingBottom: 20 },
  addBtn: {
    display: 'block',
    width: 'calc(100% - 32px)',
    margin: '4px 16px 6px',
    padding: 14,
    backgroundColor: '#059669',
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 700,
    border: 'none',
    borderRadius: 12,
    cursor: 'pointer',
  },
  dashboardBtn: {
    display: 'block',
    width: 'calc(100% - 32px)',
    margin: '0 16px 8px',
    padding: 12,
    backgroundColor: '#FFFFFF',
    color: '#059669',
    fontSize: 15,
    fontWeight: 600,
    border: '1px solid #059669',
    borderRadius: 12,
    cursor: 'pointer',
  },
  sectionHeader: { padding: '8px 16px 4px' },
  sectionTitle: { fontSize: 16, fontWeight: 700, color: '#111827' },
  loading: { textAlign: 'center', padding: 20, color: '#6B7280' },
  empty: { textAlign: 'center', padding: '40px 24px' },
  emptyText: { fontSize: 16, fontWeight: 600, color: '#6B7280' },
  emptySub: { fontSize: 13, color: '#9CA3AF', marginTop: 4 },
};

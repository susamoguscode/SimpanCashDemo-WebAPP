import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMonthlySummaries, getSummary, MonthlySummary } from '../db';
import { formatRupiah } from '../utils/currency';

const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export default function Dashboard() {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(currentYear);
  const [monthlyData, setMonthlyData] = useState<MonthlySummary[]>([]);
  const [yearSummary, setYearSummary] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [year]);

  const loadData = async () => {
    setLoading(true);
    try {
      const startDate = `${year}-01-01T00:00:00.000Z`;
      const endDate = `${year}-12-31T23:59:59.999Z`;
      const [summaries, summary] = await Promise.all([
        getMonthlySummaries(year),
        getSummary(startDate, endDate),
      ]);
      setMonthlyData(summaries);
      setYearSummary(summary);
    } catch {
      setMonthlyData([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.yearNav}>
        <button onClick={() => setYear((y) => y - 1)} style={styles.navBtn}>
          {'<<'}
        </button>
        <div style={styles.yearText}>{year}</div>
        <button
          onClick={() => setYear((y) => y + 1)}
          style={styles.navBtn}
          disabled={year >= currentYear}
        >
          <span style={{ color: year >= currentYear ? '#D1D5DB' : '#059669' }}>{'>>'}</span>
        </button>
      </div>

      <div style={styles.yearSummary}>
        <div style={styles.yearRow}>
          <div style={styles.yearItem}>
            <div style={styles.yearLabel}>Pemasukan</div>
            <div style={{ ...styles.yearValue, color: '#059669' }}>
              {formatRupiah(yearSummary.totalIncome)}
            </div>
          </div>
          <div style={styles.yearItem}>
            <div style={styles.yearLabel}>Pengeluaran</div>
            <div style={{ ...styles.yearValue, color: '#DC2626' }}>
              {formatRupiah(yearSummary.totalExpense)}
            </div>
          </div>
        </div>
        <div style={styles.yearBalanceRow}>
          <div style={styles.yearBalanceLabel}>Saldo Tahun {year}</div>
          <div
            style={{
              ...styles.yearBalanceValue,
              color: yearSummary.balance >= 0 ? '#059669' : '#DC2626',
            }}
          >
            {formatRupiah(yearSummary.balance)}
          </div>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 40, color: '#6B7280' }}>Memuat...</div>
      ) : (
        monthlyData.map((m) => (
          <div key={m.month} style={styles.monthCard}>
            <div style={styles.monthName}>{MONTHS[m.month - 1]}</div>
            <div style={styles.monthRow}>
              <div style={styles.monthItem}>
                <div style={styles.monthLabel}>Pemasukan</div>
                <div style={{ ...styles.monthValue, color: '#059669' }}>
                  {formatRupiah(m.income)}
                </div>
              </div>
              <div style={styles.monthDivider} />
              <div style={styles.monthItem}>
                <div style={styles.monthLabel}>Pengeluaran</div>
                <div style={{ ...styles.monthValue, color: '#DC2626' }}>
                  {formatRupiah(m.expense)}
                </div>
              </div>
            </div>
            <div style={styles.monthBalanceRow}>
              <div style={styles.monthBalanceLabel}>Saldo Bulan</div>
              <div
                style={{
                  ...styles.monthBalanceValue,
                  color: m.balance >= 0 ? '#059669' : '#DC2626',
                }}
              >
                {formatRupiah(m.balance)}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { flex: 1, backgroundColor: '#F3F4F6', minHeight: '100vh' },
  yearNav: {
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    padding: '12px 0', gap: 20,
  },
  navBtn: { padding: 8, background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, fontWeight: 800 },
  yearText: { fontSize: 22, fontWeight: 800, color: '#111827', minWidth: 60, textAlign: 'center' },
  yearSummary: {
    backgroundColor: '#FFFFFF', margin: '0 16px 8px', borderRadius: 12, padding: 16,
    boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
  },
  yearRow: { display: 'flex' },
  yearItem: { flex: 1, textAlign: 'center' },
  yearLabel: { fontSize: 12, color: '#6B7280', marginBottom: 4 },
  yearValue: { fontSize: 16, fontWeight: 700 },
  yearBalanceRow: {
    display: 'flex', justifyContent: 'space-between',
    marginTop: 10, paddingTop: 10, borderTop: '1px solid #E5E7EB',
  },
  yearBalanceLabel: { fontSize: 13, color: '#6B7280' },
  yearBalanceValue: { fontSize: 16, fontWeight: 800 },
  monthCard: {
    backgroundColor: '#FFFFFF', margin: '0 16px 6px', borderRadius: 10, padding: 14,
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
  },
  monthName: { fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 8 },
  monthRow: { display: 'flex', alignItems: 'center' },
  monthItem: { flex: 1, textAlign: 'center' },
  monthLabel: { fontSize: 11, color: '#6B7280', marginBottom: 2 },
  monthValue: { fontSize: 14, fontWeight: 600 },
  monthDivider: { width: 1, height: 30, backgroundColor: '#E5E7EB' },
  monthBalanceRow: {
    display: 'flex', justifyContent: 'space-between',
    marginTop: 8, paddingTop: 8, borderTop: '1px solid #E5E7EB',
  },
  monthBalanceLabel: { fontSize: 12, color: '#6B7280' },
  monthBalanceValue: { fontSize: 14, fontWeight: 700 },
};

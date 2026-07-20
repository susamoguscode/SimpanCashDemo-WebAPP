import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTransactionStore } from '../utils/store';
import { TransactionInput } from '../db';
import DateTimePickerModal from '../components/DateTimePickerModal';

const EXPENSE_CATEGORIES = [
  { key: 'pengeluaran_wajib', label: 'Pengeluaran Wajib' },
  { key: 'makanan_minuman', label: 'Makanan & Minuman' },
  { key: 'entertainment', label: 'Entertainment' },
  { key: 'pengeluaran_lain', label: 'Lainnya' },
];

const INCOME_CATEGORIES = [
  { key: 'gaji', label: 'Gaji' },
  { key: 'bonus_hadiah', label: 'Bonus/Hadiah' },
  { key: 'pemasukan_lain', label: 'Lainnya' },
];

export default function Edit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { transactions, editTransaction, removeTransaction, loadSummary } =
    useTransactionStore();

  const transaction = transactions.find((t) => t.id === id);

  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amountText, setAmountText] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (transaction) {
      setType(transaction.type);
      setAmountText(transaction.amount.toString());
      setCategory(transaction.category);
      setDescription(transaction.description || '');
      setSelectedDate(new Date(transaction.transaction_date));
    }
  }, [transaction]);

  if (!transaction || !id) {
    return (
      <div style={styles.container}>
        <div style={styles.error}>Transaksi tidak ditemukan</div>
      </div>
    );
  }

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleSave = async () => {
    const amount = parseInt(amountText.replace(/\D/g, ''), 10) || 0;
    if (amount <= 0) {
      alert('Nominal harus diisi');
      return;
    }
    setSubmitting(true);
    try {
      await editTransaction(id, {
        type,
        amount,
        category,
        transaction_date: selectedDate.toISOString(),
        description: description.trim() || null,
      });
      await loadSummary();
      navigate('/');
    } catch (e: any) {
      alert(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = () => {
    if (window.confirm('Yakin ingin menghapus transaksi ini?')) {
      removeTransaction(id);
      loadSummary();
      navigate('/');
    }
  };

  const formatDateDisplay = (d: Date) => {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
    ];
    return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()} ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  };

  return (
    <div style={styles.container}>
      <div style={styles.section}>
        <div style={styles.label}>Jenis</div>
        <div style={styles.typeRow}>
          <button
            onClick={() => { setType('expense'); setCategory('pengeluaran_lain'); }}
            style={{ ...styles.typeBtn, ...(type === 'expense' ? styles.typeBtnActiveExpense : {}) }}
          >
            Pengeluaran
          </button>
          <button
            onClick={() => { setType('income'); setCategory('pemasukan_lain'); }}
            style={{ ...styles.typeBtn, ...(type === 'income' ? styles.typeBtnActiveIncome : {}) }}
          >
            Pemasukan
          </button>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.label}>Nominal (Rp)</div>
        <input
          style={styles.input}
          placeholder="50000"
          type="number"
          value={amountText}
          onChange={(e) => setAmountText(e.target.value)}
        />
      </div>

      <div style={styles.section}>
        <div style={styles.label}>Kategori</div>
        <div style={styles.catGrid}>
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setCategory(cat.key)}
              style={{ ...styles.catBtn, ...(category === cat.key ? styles.catBtnActive : {}) }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.label}>Deskripsi</div>
        <input
          style={styles.input}
          placeholder="Deskripsi transaksi"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div style={styles.section}>
        <div style={styles.label}>Tanggal & Waktu</div>
        <button style={styles.dateBtn} onClick={() => setShowDatePicker(true)}>
          <span>{formatDateDisplay(selectedDate)}</span>
          <span>&#x1F552;</span>
        </button>
      </div>

      <button
        onClick={handleSave}
        disabled={submitting}
        style={{ ...styles.saveBtn, opacity: submitting ? 0.5 : 1 }}
      >
        {submitting ? 'Menyimpan...' : 'Simpan Perubahan'}
      </button>

      <button onClick={handleDelete} style={styles.deleteBtn}>
        Hapus Transaksi
      </button>

      <DateTimePickerModal
        visible={showDatePicker}
        date={selectedDate}
        onConfirm={(d) => { setSelectedDate(d); setShowDatePicker(false); }}
        onCancel={() => setShowDatePicker(false)}
      />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { flex: 1, backgroundColor: '#F3F4F6', minHeight: '100vh' },
  error: { fontSize: 16, color: '#6B7280', textAlign: 'center', marginTop: 40 },
  section: { padding: '16px 16px 0' },
  label: { fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 8 },
  input: {
    width: '100%', padding: '12px 14px', fontSize: 15, color: '#111827',
    border: '1px solid #D1D5DB', borderRadius: 10, backgroundColor: '#FFFFFF',
    boxSizing: 'border-box',
  },
  typeRow: { display: 'flex', gap: 8 },
  typeBtn: {
    flex: 1, padding: 12, borderRadius: 10, border: '1px solid #D1D5DB',
    backgroundColor: '#FFFFFF', cursor: 'pointer',
    fontSize: 15, fontWeight: 600, color: '#6B7280',
  },
  typeBtnActiveExpense: { borderColor: '#DC2626', backgroundColor: '#FEF2F2', color: '#111827' },
  typeBtnActiveIncome: { borderColor: '#059669', backgroundColor: '#ECFDF5', color: '#111827' },
  catGrid: { display: 'flex', flexWrap: 'wrap', gap: 8 },
  catBtn: {
    padding: '8px 16px', borderRadius: 20, border: '1px solid #D1D5DB',
    backgroundColor: '#FFFFFF', cursor: 'pointer',
    fontSize: 13, color: '#6B7280',
  },
  catBtnActive: { borderColor: '#059669', backgroundColor: '#ECFDF5', color: '#059669', fontWeight: 600 },
  dateBtn: {
    width: '100%', padding: '12px 14px', fontSize: 15, color: '#111827',
    border: '1px solid #D1D5DB', borderRadius: 10, backgroundColor: '#FFFFFF',
    cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    boxSizing: 'border-box',
  },
  saveBtn: {
    width: 'calc(100% - 32px)', margin: '24px 16px 8px', padding: 14,
    backgroundColor: '#059669', color: '#FFFFFF', fontSize: 16, fontWeight: 700,
    border: 'none', borderRadius: 12, cursor: 'pointer',
  },
  deleteBtn: {
    width: 'calc(100% - 32px)', margin: '8px 16px 40px', padding: 14,
    backgroundColor: '#FFFFFF', color: '#DC2626', fontSize: 16, fontWeight: 600,
    border: '1px solid #DC2626', borderRadius: 12, cursor: 'pointer',
  },
};

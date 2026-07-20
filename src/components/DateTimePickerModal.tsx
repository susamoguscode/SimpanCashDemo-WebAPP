import React, { useState } from 'react';

interface Props {
  visible: boolean;
  date: Date;
  onConfirm: (date: Date) => void;
  onCancel: () => void;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export default function DateTimePickerModal({ visible, date, onConfirm, onCancel }: Props) {
  const [year, setYear] = useState(date.getFullYear());
  const [month, setMonth] = useState(date.getMonth() + 1);
  const [day, setDay] = useState(date.getDate());
  const [hour, setHour] = useState(date.getHours());
  const [minute, setMinute] = useState(date.getMinutes());

  if (!visible) return null;

  const daysInMonth = new Date(year, month, 0).getDate();
  const clampDay = (d: number) => Math.max(1, Math.min(daysInMonth, d));

  const handleConfirm = () => {
    onConfirm(new Date(year, month - 1, clampDay(day), hour, minute));
  };

  const PickerRow = ({
    label,
    display,
    onInc,
    onDec,
  }: {
    label: string;
    display: string;
    onInc: () => void;
    onDec: () => void;
  }) => (
    <div style={styles.pickerRow}>
      <div style={styles.pickerLabel}>{label}</div>
      <button onClick={onDec} style={styles.arrowBtn}>{'<'}</button>
      <div style={styles.valueBox}>
        <span style={styles.valueText}>{display}</span>
      </div>
      <button onClick={onInc} style={styles.arrowBtn}>{'>'}</button>
    </div>
  );

  return (
    <div style={styles.overlay} onClick={onCancel}>
      <div style={styles.card} onClick={(e) => e.stopPropagation()}>
        <div style={styles.title}>Pilih Tanggal & Waktu</div>
        <div style={styles.grid}>
          <PickerRow label="Tahun" display={year.toString()} onInc={() => setYear((y) => Math.min(y + 1, 2099))} onDec={() => setYear((y) => Math.max(y - 1, 2000))} />
          <PickerRow label="Bulan" display={MONTHS[month - 1]} onInc={() => setMonth((m) => (m % 12) + 1)} onDec={() => setMonth((m) => (m === 1 ? 12 : m - 1))} />
          <PickerRow label="Hari" display={day.toString()} onInc={() => setDay((d) => clampDay(d + 1))} onDec={() => setDay((d) => clampDay(d - 1))} />
          <PickerRow label="Jam" display={hour.toString().padStart(2, '0')} onInc={() => setHour((h) => (h + 1) % 24)} onDec={() => setHour((h) => (h === 0 ? 23 : h - 1))} />
          <PickerRow label="Menit" display={minute.toString().padStart(2, '0')} onInc={() => setMinute((m) => (m + 1) % 60)} onDec={() => setMinute((m) => (m === 0 ? 59 : m - 1))} />
        </div>
        <div style={styles.buttons}>
          <button onClick={onCancel} style={styles.cancelBtn}>Batal</button>
          <button onClick={handleConfirm} style={styles.confirmBtn}>Simpan</button>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    width: '85%',
    maxWidth: 340,
  },
  title: { fontSize: 17, fontWeight: 700, color: '#111827', textAlign: 'center', marginBottom: 16 },
  grid: { display: 'flex', flexDirection: 'column', gap: 10 },
  pickerRow: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 },
  pickerLabel: { width: 50, fontSize: 14, color: '#6B7280', fontWeight: 500 },
  arrowBtn: {
    width: 36, height: 36, borderRadius: 8, border: 'none',
    backgroundColor: '#F3F4F6', cursor: 'pointer',
    fontSize: 16, color: '#374151', fontWeight: 700,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  valueBox: {
    minWidth: 80, height: 36, borderRadius: 8, backgroundColor: '#ECFDF5',
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 12px',
  },
  valueText: { fontSize: 15, fontWeight: 700, color: '#059669' },
  buttons: { display: 'flex', gap: 10, marginTop: 18 },
  cancelBtn: {
    flex: 1, padding: '12px 0', borderRadius: 10, border: 'none',
    backgroundColor: '#F3F4F6', cursor: 'pointer',
    fontSize: 15, fontWeight: 600, color: '#6B7280',
  },
  confirmBtn: {
    flex: 1, padding: '12px 0', borderRadius: 10, border: 'none',
    backgroundColor: '#059669', cursor: 'pointer',
    fontSize: 15, fontWeight: 600, color: '#FFFFFF',
  },
};

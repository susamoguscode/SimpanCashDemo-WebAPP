import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Add from './pages/Add';
import Edit from './pages/Edit';
import Dashboard from './pages/Dashboard';

function BackButton() {
  const navigate = useNavigate();
  return (
    <button onClick={() => navigate(-1)} style={styles.backBtn}>
      &larr; Kembali
    </button>
  );
}

function Layout({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <div style={styles.layout}>
      <header style={styles.header}>
        <BackButton />
        <div style={styles.headerTitle}>{title}</div>
        <div style={{ width: 60 }} />
      </header>
      <main style={styles.main}>{children}</main>
    </div>
  );
}

function HomePage() {
  return (
    <Layout title="SimpanCash">
      <Home />
    </Layout>
  );
}

function AddPage() {
  return (
    <Layout title="Tambah Transaksi">
      <Add />
    </Layout>
  );
}

function EditPage() {
  return (
    <Layout title="Edit Transaksi">
      <Edit />
    </Layout>
  );
}

function DashboardPage() {
  return (
    <Layout title="Dashboard">
      <Dashboard />
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add" element={<AddPage />} />
        <Route path="/edit/:id" element={<EditPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  );
}

const styles: Record<string, React.CSSProperties> = {
  layout: {
    maxWidth: 480,
    margin: '0 auto',
    backgroundColor: '#F3F4F6',
    minHeight: '100vh',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  header: {
    backgroundColor: '#059669',
    padding: '12px 16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: { fontSize: 17, fontWeight: 700, color: '#FFFFFF' },
  backBtn: {
    background: 'none', border: 'none', color: '#FFFFFF', fontSize: 15, cursor: 'pointer',
    fontWeight: 600, width: 60, textAlign: 'left', padding: 0,
  },
  main: { flex: 1 },
};

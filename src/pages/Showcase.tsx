import React, { useState } from 'react';
import {
  Button,
  Input,
  Badge,
  Card,
  ProgressBar,
  ScoreRing,
  XPBar,
  TabBar,
  BottomSheet,
  Toast,
  Skeleton,
  Avatar,
  FloatingBtn,
  Chip,
  Divider,
} from '../components/atoms';
import {
  Home,
  BookOpen,
  PenTool,
  History,
  User,
  Plus,
  ArrowRight,
} from 'lucide-react';

export const Showcase: React.FC = () => {
  // State for interactive elements
  const [inputText, setInputText] = useState('');
  const [inputError, setInputError] = useState('');
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [selectedChips, setSelectedChips] = useState<string[]>(['esai']);
  const [btnLoading, setBtnLoading] = useState(false);

  // Toast state
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'info' | 'success' | 'error'>('info');
  const [isToastOpen, setIsToastOpen] = useState(false);

  const triggerToast = (msg: string, type: 'info' | 'success' | 'error') => {
    setToastMessage(msg);
    setToastType(type);
    setIsToastOpen(true);
  };

  const handleChipClick = (id: string) => {
    if (selectedChips.includes(id)) {
      setSelectedChips(selectedChips.filter((c) => c !== id));
    } else {
      setSelectedChips([...selectedChips, id]);
    }
  };

  // Tabs structure
  const tabs = [
    { id: 'home', label: 'Beranda', icon: <Home className="w-5 h-5" /> },
    { id: 'materi', label: 'Materi', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'tulis', label: 'Tulis', icon: <PenTool className="w-5 h-5" />, isFab: true },
    { id: 'riwayat', label: 'Riwayat', icon: <History className="w-5 h-5" /> },
    { id: 'profil', label: 'Profil', icon: <User className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      {/* Header */}
      <header className="bg-gradient-to-r from-brand-primary to-brand-dark px-6 py-12 text-white shadow-md">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <span className="bg-white/20 backdrop-blur-sm text-xs uppercase px-2.5 py-1 rounded-full font-bold tracking-wider">
              ARIA Design System v1.0
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-extrabold mt-3">
            Sistem Desain VerbaAI
          </h1>
          <p className="text-brand-xlight/80 text-sm md:text-base mt-2 max-w-xl font-body font-medium leading-relaxed">
            Perpustakaan komponen atom untuk VerbaAI — platform bimbingan menulis Bahasa Indonesia berbasis AI. Sentuhan Linear, Notion, dan Duolingo.
          </p>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-6 py-10 flex flex-col gap-12">
        {/* 1. BUTTONS */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-display font-extrabold border-b border-gray-200 pb-2 flex items-center gap-2 text-gray-900">
            <span className="w-2 h-6 bg-brand-primary rounded-full" />
            1. Tombol (Button)
          </h2>
          <Card className="p-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="ghost">Ghost Button</Button>
              <Button variant="danger">Danger Button</Button>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small Size</Button>
              <Button size="md">Medium (Default)</Button>
              <Button size="lg">Large Size</Button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                loading={btnLoading}
                onClick={() => {
                  setBtnLoading(true);
                  setTimeout(() => setBtnLoading(false), 2000);
                }}
              >
                Klik untuk memicu Loading
              </Button>
              <Button disabled>Disabled Button</Button>
              <Button variant="secondary" size="sm">
                <Plus className="w-4 h-4" /> Tambah Item
              </Button>
            </div>
          </Card>
        </section>

        {/* 2. INPUTS */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-display font-extrabold border-b border-gray-200 pb-2 flex items-center gap-2 text-gray-900">
            <span className="w-2 h-6 bg-brand-primary rounded-full" />
            2. Input Fields
          </h2>
          <Card className="p-6 flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Nama Lengkap"
                placeholder="Masukkan nama lengkap Anda"
                value={inputText}
                onChange={(e) => {
                  setInputText(e.target.value);
                  if (e.target.value.length < 3) {
                    setInputError('Nama minimal 3 karakter');
                  } else {
                    setInputError('');
                  }
                }}
                error={inputError}
                helperText="Nama akan ditampilkan di profil"
                maxChar={30}
              />
              <Input
                label="Email Institusi"
                type="email"
                placeholder="mhs@kampus.ac.id"
                helperText="Gunakan email kampus untuk diskon"
              />
            </div>
            <Input
              multiline
              label="Tulis Cerita Singkat"
              placeholder="Tulis tulisan Bahasa Indonesia Anda di sini..."
              maxChar={250}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
          </Card>
        </section>

        {/* 3. BADGES */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-display font-extrabold border-b border-gray-200 pb-2 flex items-center gap-2 text-gray-900">
            <span className="w-2 h-6 bg-brand-primary rounded-full" />
            3. Lencana (Badge)
          </h2>
          <Card className="p-6">
            <div className="flex flex-wrap gap-3">
              <Badge variant="neutral">Netral</Badge>
              <Badge variant="info">Informasi</Badge>
              <Badge variant="success">Berhasil</Badge>
              <Badge variant="warning">Peringatan</Badge>
              <Badge variant="danger">Kesalahan</Badge>
            </div>
          </Card>
        </section>

        {/* 4. CARDS */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-display font-extrabold border-b border-gray-200 pb-2 flex items-center gap-2 text-gray-900">
            <span className="w-2 h-6 bg-brand-primary rounded-full" />
            4. Kartu (Card)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-5">
              <h3 className="font-display font-bold text-sm">Base Card</h3>
              <p className="text-xs text-gray-600 mt-1 font-body">
                Memiliki shadow halus, border-gray-200, dan padding standar.
              </p>
            </Card>
            <Card variant="interactive" className="p-5" onClick={() => triggerToast('Kartu interaktif diklik!', 'success')}>
              <h3 className="font-display font-bold text-sm">Interactive Card</h3>
              <p className="text-xs text-gray-600 mt-1 font-body">
                Naik ke atas saat dihover. Klik untuk mencoba interaksi!
              </p>
            </Card>
            <Card variant="flat" className="p-5">
              <h3 className="font-display font-bold text-sm">Flat Card</h3>
              <p className="text-xs text-gray-600 mt-1 font-body">
                Tanpa efek bayangan. Cocok untuk tata letak minimalis.
              </p>
            </Card>
          </div>
        </section>

        {/* 5. PROGRESS & XP BAR */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-display font-extrabold border-b border-gray-200 pb-2 flex items-center gap-2 text-gray-900">
            <span className="w-2 h-6 bg-brand-primary rounded-full" />
            5. Progress & XP Gamification
          </h2>
          <Card className="p-6 flex flex-col gap-6">
            <div>
              <h3 className="font-display font-bold text-xs text-gray-400 uppercase tracking-wider mb-2">ProgressBar</h3>
              <ProgressBar value={72} showLabel />
            </div>
            
            <Divider />

            <div>
              <h3 className="font-display font-bold text-xs text-gray-400 uppercase tracking-wider mb-2">XPBar (Duolingo Style)</h3>
              <XPBar currentXp={140} nextLevelXp={200} level={5} />
            </div>
          </Card>
        </section>

        {/* 6. SCORE RING */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-display font-extrabold border-b border-gray-200 pb-2 flex items-center gap-2 text-gray-900">
            <span className="w-2 h-6 bg-brand-primary rounded-full" />
            6. Lingkaran Skor (ScoreRing)
          </h2>
          <Card className="p-6 flex flex-col gap-4">
            <p className="text-xs text-gray-600">
              Menampilkan skor penilaian AI dengan warna adaptif: Merah (&lt;60), Kuning (60-79), Hijau (&ge;80).
            </p>
            <div className="flex justify-around items-center flex-wrap gap-4">
              <div className="flex flex-col items-center gap-2">
                <ScoreRing score={45} />
                <Badge variant="danger">Kurang (&lt;60)</Badge>
              </div>
              <div className="flex flex-col items-center gap-2">
                <ScoreRing score={75} />
                <Badge variant="warning">Cukup (60-79)</Badge>
              </div>
              <div className="flex flex-col items-center gap-2">
                <ScoreRing score={92} />
                <Badge variant="success">Sempurna (&ge;80)</Badge>
              </div>
            </div>
          </Card>
        </section>

        {/* 7. CHIPS & DIVIDER */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-display font-extrabold border-b border-gray-200 pb-2 flex items-center gap-2 text-gray-900">
            <span className="w-2 h-6 bg-brand-primary rounded-full" />
            7. Chip & Divider
          </h2>
          <Card className="p-6 flex flex-col gap-5">
            <div>
              <h3 className="font-display font-bold text-xs text-gray-400 uppercase tracking-wider mb-3">Chip Latihan (Multi-select)</h3>
              <div className="flex flex-wrap gap-2">
                {['esai', 'laporan', 'cerita_pendek', 'artikel', 'argumen'].map((mode) => (
                  <Chip
                    key={mode}
                    label={mode.replace('_', ' ').toUpperCase()}
                    selected={selectedChips.includes(mode)}
                    onClick={() => handleChipClick(mode)}
                  />
                ))}
              </div>
            </div>

            <Divider text="BATAS DOKUMEN" />

            <div>
              <h3 className="font-display font-bold text-xs text-gray-400 uppercase tracking-wider mb-2">Divider Standar</h3>
              <Divider />
            </div>
          </Card>
        </section>

        {/* 8. AVATAR & SKELETON */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-display font-extrabold border-b border-gray-200 pb-2 flex items-center gap-2 text-gray-900">
            <span className="w-2 h-6 bg-brand-primary rounded-full" />
            8. Avatar & Skeleton Loaders
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-6 flex flex-col gap-4">
              <h3 className="font-display font-bold text-xs text-gray-400 uppercase tracking-wider">Avatar dengan Lencana Level</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Avatar size="sm" alt="User A" level={2} />
                <Avatar size="md" alt="User B" level={5} />
                <Avatar size="lg" alt="User C" level={12} />
                <Avatar size="xl" alt="User D" level={45} />
              </div>
            </Card>
            <Card className="p-6 flex flex-col gap-4">
              <h3 className="font-display font-bold text-xs text-gray-400 uppercase tracking-wider">Skeleton Loader (Shimmer)</h3>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <Skeleton variant="circle" width={40} height={40} />
                  <div className="flex-1">
                    <Skeleton variant="text" width="60%" />
                    <Skeleton variant="text" width="40%" className="!mb-0" />
                  </div>
                </div>
                <Skeleton variant="rect" height={60} className="mt-2" />
              </div>
            </Card>
          </div>
        </section>

        {/* 9. INTERACTIVE TRIGGERS: BOTTOM SHEET & TOAST */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-display font-extrabold border-b border-gray-200 pb-2 flex items-center gap-2 text-gray-900">
            <span className="w-2 h-6 bg-brand-primary rounded-full" />
            9. Interaksi Bottom Sheet & Toasts
          </h2>
          <Card className="p-6 flex flex-col gap-4">
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => setIsSheetOpen(true)} variant="secondary">
                Buka Bottom Sheet
              </Button>
              <Button onClick={() => triggerToast('Latihan selesai! +25 XP didapatkan.', 'success')} variant="primary">
                Trigger Success Toast
              </Button>
              <Button onClick={() => triggerToast('Koneksi internet bermasalah. Coba lagi.', 'error')} variant="danger">
                Trigger Error Toast
              </Button>
              <Button onClick={() => triggerToast('Mengunggah dokumen...', 'info')} variant="ghost" className="border border-gray-200">
                Trigger Info Toast
              </Button>
            </div>
          </Card>
        </section>
      </main>

      {/* Floating help button */}
      <FloatingBtn onClick={() => triggerToast('Butuh bantuan? Silakan klik tombol Bottom Sheet atau menu kami!', 'info')} />

      {/* Bottom Tab Bar (Fixed center wrapper matching mobile layout) */}
      <div className="max-w-[430px] mx-auto mt-6">
        <TabBar
          tabs={tabs}
          activeTab={activeTab}
          onChange={(id) => {
            setActiveTab(id);
            triggerToast(`Tab berganti ke: ${id.toUpperCase()}`, 'info');
          }}
        />
      </div>

      {/* Bottom Sheet Modal */}
      <BottomSheet
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        title="Pusat Bantuan VerbaAI"
      >
        <div className="flex flex-col gap-4">
          <p className="text-sm text-gray-600 leading-relaxed font-body">
            Selamat datang di pusat bantuan VerbaAI. Berikut adalah panduan singkat yang dapat Anda ikuti:
          </p>
          <div className="flex flex-col gap-2.5">
            {[
              { title: 'Cara Menggunakan', desc: 'Pelajari alur latihan menulis VerbaAI.' },
              { title: 'Tips Menulis', desc: 'Kumpulan tips dari pakar Bahasa Indonesia.' },
              { title: 'Tentang Fitur', desc: 'Mengenal 6 dimensi penilaian menulis.' },
            ].map((item, idx) => (
              <Card key={idx} variant="interactive" className="p-3.5 flex justify-between items-center" onClick={() => triggerToast(`Membuka: ${item.title}`, 'info')}>
                <div>
                  <h4 className="font-display font-semibold text-xs text-gray-900">{item.title}</h4>
                  <p className="text-[11px] text-gray-600 mt-0.5">{item.desc}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-brand-primary" />
              </Card>
            ))}
          </div>
          <Button onClick={() => setIsSheetOpen(false)} className="w-full mt-2">
            Mengerti & Tutup
          </Button>
        </div>
      </BottomSheet>

      {/* Toast Notification Container */}
      <Toast
        message={toastMessage}
        type={toastType}
        isOpen={isToastOpen}
        onClose={() => setIsToastOpen(false)}
      />
    </div>
  );
};

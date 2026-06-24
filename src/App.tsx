import React, { useState, useRef, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';

// Page imports
import { Landing } from './pages/Landing';
import { Showcase } from './pages/Showcase';
import { Onboarding } from './pages/Onboarding';
import { Dashboard } from './pages/Dashboard';
import { ModeSelect } from './pages/ModeSelect';
import { Editor } from './pages/Editor';
import { Results } from './pages/Results';
import { DetailSaran } from './pages/DetailSaran';
import { Upload } from './pages/Upload';
import { Challenge } from './pages/Challenge';
import { Profile } from './pages/Profile';
import { Settings as SettingsPage } from './pages/Settings';

// Atom imports
import { BottomSheet, FloatingBtn, Toast, Button, Card } from './components/atoms';
import {
  ChevronDown,
  LogOut,
  Settings,
  User,
  Menu,
  X,
  Sparkles,
  Zap,
  ArrowRight,
  Send,
} from 'lucide-react';
import { useAppStore } from './store/useAppStore';

const queryClient = new QueryClient();
type HelpViewType = 'menu' | 'cara' | 'tips' | 'fitur' | 'lapor';

// ─── App nav links (logged-in state) ──────────────────────────────────────────
const APP_NAV_LINKS = [
  { label: 'Beranda', path: '/dashboard' },
  { label: 'Tulis Baru', path: '/mode-select' },
  { label: 'Koreksi File', path: '/upload' },
  { label: 'Tantangan', path: '/challenge' },
];

// ─── Landing nav links ─────────────────────────────────────────────────────────
const LANDING_NAV_LINKS = [
  { label: 'Beranda', hash: '#hero' },
  { label: 'Fitur', hash: '#fitur' },
  { label: 'Cara Kerja', hash: '#cara-kerja' },
  { label: 'Tentang', hash: '#tentang' },
];

// ─── Logo SVG ─────────────────────────────────────────────────────────────────
const OwlLogo: React.FC = () => (
  <div className="w-8 h-8 bg-gradient-to-br from-brand-primary to-brand-dark rounded-lg flex items-center justify-center shadow-sm">
    <svg viewBox="0 0 100 100" className="w-5 h-5" fill="none">
      <rect x="25" y="30" width="50" height="50" rx="25" fill="white" />
      <path d="M25 35L35 20L45 30H55L65 20L75 35" fill="white" />
      <circle cx="38" cy="45" r="9" fill="#EEEDFE" />
      <circle cx="62" cy="45" r="9" fill="#EEEDFE" />
      <circle cx="38" cy="45" r="4" fill="#1A1733" />
      <circle cx="62" cy="45" r="4" fill="#1A1733" />
      <path d="M47 50L53 50L50 55Z" fill="#FDCB6E" />
    </svg>
  </div>
);

// ─── Top Navbar ────────────────────────────────────────────────────────────────
const TopNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAppStore();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isLanding = location.pathname === '/';
  const isOnboarding = location.pathname === '/onboarding';

  // Hide completely on onboarding
  if (isOnboarding) return null;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className={`sticky top-0 z-40 border-b transition-colors ${
      isLanding ? 'bg-white/90 backdrop-blur-md border-gray-200/60 shadow-sm' : 'bg-white border-gray-200/80 shadow-sm'
    }`}>
      <div className="max-w-screen-xl mx-auto px-6 h-16 flex items-center justify-between gap-6">

        {/* ── Logo ── */}
        <Link to="/" className="flex items-center gap-2 select-none flex-shrink-0">
          <OwlLogo />
          <span className="font-display font-extrabold text-xl tracking-tight text-brand-primary">
            Verba<span className="text-gray-900">AI</span>
          </span>
        </Link>

        {/* ── Desktop Nav Links ── */}
        <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
          {isLanding ? (
            // Landing page: anchor links
            LANDING_NAV_LINKS.map((link) => (
              <a
                key={link.hash}
                href={link.hash}
                className="px-4 py-2 rounded-md text-sm font-semibold text-gray-600 hover:text-brand-primary hover:bg-brand-xlight/50 transition-all"
              >
                {link.label}
              </a>
            ))
          ) : (
            // App: router links with active indicator
            APP_NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/dashboard'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-md text-sm font-semibold transition-all relative ${
                    isActive
                      ? 'text-brand-primary'
                      : 'text-gray-600 hover:text-brand-primary hover:bg-brand-xlight/50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="navUnderline"
                        className="absolute bottom-0.5 left-3 right-3 h-0.5 bg-brand-primary rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))
          )}
        </nav>

        {/* ── Right ── */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {isLanding ? (
            // Landing: Masuk + Daftar buttons
            <>
              <button
                onClick={() => navigate('/dashboard')}
                className="hidden sm:block text-sm font-display font-bold text-gray-600 hover:text-brand-primary px-4 py-2 rounded-md transition-colors"
              >
                Masuk
              </button>
              <button
                onClick={() => navigate('/onboarding')}
                className="flex items-center gap-2 bg-brand-primary hover:bg-brand-dark text-white font-display font-bold text-sm px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200"
              >
                Daftar Gratis
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          ) : (
            // App: XP + Level + User avatar
            <>
              <div className="hidden sm:flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-full px-3 py-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span className="font-display font-bold text-xs text-amber-700">{user.xp} XP</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 bg-brand-xlight border border-brand-light/30 rounded-full px-3 py-1.5">
                <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
                <span className="font-display font-bold text-xs text-brand-primary">Lv. {user.level}</span>
              </div>

              {/* User Avatar + Dropdown */}
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full border border-gray-200 hover:border-brand-primary/40 hover:bg-brand-xlight/30 transition-all focus:outline-none"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-primary to-brand-dark flex items-center justify-center text-white font-display font-bold text-xs flex-shrink-0 shadow-sm">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:block text-sm font-semibold text-gray-800 max-w-[120px] truncate">
                    {user.name}
                  </span>
                  <ChevronDown className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-200 ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50"
                    >
                      <div className="p-3 border-b border-gray-100">
                        <p className="text-xs font-display font-bold text-gray-900 truncate">{user.name}</p>
                        <p className="text-[10px] text-gray-500 font-body mt-0.5">Level {user.level} • {user.xp} XP</p>
                      </div>
                      <div className="p-1.5 flex flex-col gap-0.5">
                        {[
                          { icon: <User className="w-4 h-4" />, label: 'Profil Saya', action: () => { navigate('/profile'); setUserMenuOpen(false); } },
                          { icon: <Settings className="w-4 h-4" />, label: 'Pengaturan', action: () => { navigate('/settings'); setUserMenuOpen(false); } },
                          { icon: <LogOut className="w-4 h-4" />, label: 'Keluar', action: () => { navigate('/'); setUserMenuOpen(false); }, danger: true },
                        ].map((item) => (
                          <button
                            key={item.label}
                            onClick={item.action}
                            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left ${
                              item.danger
                                ? 'text-red-600 hover:bg-red-50'
                                : 'text-gray-700 hover:bg-gray-50 hover:text-brand-primary'
                            }`}
                          >
                            {item.icon}
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-100 bg-white overflow-hidden"
          >
            <nav className="p-3 flex flex-col gap-1">
              {isLanding
                ? LANDING_NAV_LINKS.map((link) => (
                    <a
                      key={link.hash}
                      href={link.hash}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50"
                    >
                      {link.label}
                    </a>
                  ))
                : APP_NAV_LINKS.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      end={link.path === '/dashboard'}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-brand-xlight text-brand-primary'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))
              }
              {isLanding && (
                <div className="flex gap-2 px-4 pt-2 mt-1 border-t border-gray-100">
                  <button onClick={() => { navigate('/dashboard'); setMobileMenuOpen(false); }} className="flex-1 py-2 text-sm font-bold border border-gray-200 rounded-full text-gray-700">Masuk</button>
                  <button onClick={() => { navigate('/onboarding'); setMobileMenuOpen(false); }} className="flex-1 py-2 text-sm font-bold bg-brand-primary text-white rounded-full">Daftar</button>
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

// ─── AppLayout ─────────────────────────────────────────────────────────────────
const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [helpView, setHelpView] = useState<HelpViewType>('menu');
  const [laporText, setLaporText] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [toastOpen, setToastOpen] = useState(false);

  const isOnboarding = location.pathname === '/onboarding';
  const isLanding = location.pathname === '/';

  const handleLaporSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!laporText.trim()) return;
    setToastMessage('Laporan terkirim! Tim kami akan segera meninjau masalah Anda.');
    setToastOpen(true);
    setLaporText('');
    setHelpView('menu');
    setIsHelpOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <TopNav />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating help button — only in app, not on landing/onboarding */}
      {!isLanding && !isOnboarding && (
        <FloatingBtn onClick={() => { setHelpView('menu'); setIsHelpOpen(true); }} />
      )}

      <BottomSheet
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
        title={
          helpView === 'menu' ? 'Pusat Bantuan VerbaAI'
          : helpView === 'cara' ? 'Cara Menggunakan'
          : helpView === 'tips' ? 'Tips Menulis Efektif'
          : helpView === 'fitur' ? 'Tentang Fitur & 6 Dimensi'
          : 'Laporkan Masalah'
        }
      >
        {helpView === 'menu' && (
          <div className="flex flex-col gap-3">
            <p className="text-xs text-gray-600 leading-relaxed font-body">Butuh bantuan atau informasi mengenai VerbaAI?</p>
            <div className="flex flex-col gap-2">
              {[
                { id: 'cara', title: 'Cara Menggunakan', desc: 'Langkah demi langkah latihan menulis.' },
                { id: 'tips', title: 'Tips Menulis', desc: 'Panduan diksi formal dan ejaan baku.' },
                { id: 'fitur', title: 'Tentang Fitur & 6 Dimensi', desc: 'Bagaimana AI menilai tulisan Anda.' },
                { id: 'lapor', title: 'Laporkan Masalah', desc: 'Kirim kendala teknis kepada tim kami.' },
              ].map((item) => (
                <Card key={item.id} variant="interactive" onClick={() => setHelpView(item.id as HelpViewType)} className="p-3.5 flex justify-between items-center bg-gray-50 border-gray-200">
                  <div>
                    <h4 className="font-display font-bold text-xs text-gray-900">{item.title}</h4>
                    <p className="text-[10px] text-gray-600 mt-0.5">{item.desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-brand-primary" />
                </Card>
              ))}
            </div>
          </div>
        )}
        {helpView === 'cara' && (
          <div className="flex flex-col gap-4 font-body text-xs text-gray-600">
            {[
              { step: '1', title: 'Pilih Mode Latihan', text: 'Ketuk tombol "Tulis Baru" dan pilih format esai, artikel, cerita pendek, atau laporan.' },
              { step: '2', title: 'Ketik Draf Anda', text: 'Tulis di lembar kerja editor. Minimal 300 kata untuk analisis tata bahasa komprehensif.' },
              { step: '3', title: 'Tinjau Evaluasi AI', text: 'Ketuk "Periksa dengan AI" untuk mendapatkan skor, saran, dan perbaikan ejaan instan.' },
            ].map((item) => (
              <div key={item.step} className="flex gap-3 items-start border-l-2 border-brand-light pl-3.5 py-0.5">
                <span className="font-display font-extrabold text-sm text-brand-primary">{item.step}</span>
                <div><h4 className="font-display font-bold text-gray-900">{item.title}</h4><p className="mt-1 leading-relaxed text-[11px]">{item.text}</p></div>
              </div>
            ))}
            <Button variant="secondary" size="sm" onClick={() => setHelpView('menu')} className="mt-2">Kembali ke Menu</Button>
          </div>
        )}
        {helpView === 'tips' && (
          <div className="flex flex-col gap-3 font-body text-[11px] text-gray-600 leading-relaxed">
            {[
              { t: '1. Perhatikan Kata Baku KBBI', b: 'Gunakan "analisis" (bukan "analisa"), "aktivitas" (bukan "aktifitas"), "praktik" (bukan "praktek").' },
              { t: '2. Efektivitas Paragraf', b: 'Batasi satu paragraf maksimal 4-5 kalimat dengan ide pokok di kalimat pembuka.' },
              { t: '3. Konjungsi Antarkalimat', b: '"Namun", "Oleh karena itu", "Selain itu" — untuk kelancaran keterbacaan.' },
            ].map((tip, i) => (
              <div key={i} className="p-3 bg-gray-50 border border-gray-200 rounded-sm">
                <span className="font-display font-bold text-gray-900 block text-[11px]">{tip.t}</span>
                {tip.b}
              </div>
            ))}
            <Button variant="secondary" size="sm" onClick={() => setHelpView('menu')} className="mt-2">Kembali ke Menu</Button>
          </div>
        )}
        {helpView === 'fitur' && (
          <div className="flex flex-col gap-3 font-body text-[11px] text-gray-600 leading-relaxed">
            <p className="text-xs font-semibold text-gray-900">VerbaAI mengevaluasi berdasarkan 6 dimensi:</p>
            {['Kata Baku & Diksi', 'Ejaan & Tanda Baca', 'Struktur Kalimat', 'Pengembangan Ide', 'Kohesi & Koherensi', 'Keterbacaan'].map((d, i) => (
              <div key={i} className="flex gap-2 items-start border-b border-gray-100 pb-2">
                <span className="font-display font-bold text-brand-primary text-xs">{i + 1}.</span>
                <span className="text-gray-800 font-display font-semibold text-xs">{d}</span>
              </div>
            ))}
            <Button variant="secondary" size="sm" onClick={() => setHelpView('menu')} className="mt-2">Kembali ke Menu</Button>
          </div>
        )}
        {helpView === 'lapor' && (
          <form onSubmit={handleLaporSubmit} className="flex flex-col gap-3">
            <p className="text-xs text-gray-600 font-body">Mengalami kendala teknis? Beritahu kami:</p>
            <textarea required rows={4} value={laporText} onChange={(e) => setLaporText(e.target.value)} placeholder="Deskripsikan masalah Anda..." className="w-full p-3 border border-gray-200 rounded-md outline-none font-body text-xs focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary" />
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="ghost" size="sm" onClick={() => setHelpView('menu')}>Batal</Button>
              <Button type="submit" variant="primary" size="sm"><Send className="w-3.5 h-3.5 mr-1.5" /> Kirim Laporan</Button>
            </div>
          </form>
        )}
      </BottomSheet>

      <Toast message={toastMessage} type="success" isOpen={toastOpen} onClose={() => setToastOpen(false)} />
    </div>
  );
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/mode-select" element={<ModeSelect />} />
            <Route path="/editor" element={<Editor />} />
            <Route path="/results" element={<Results />} />
            <Route path="/detail-saran" element={<DetailSaran />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/challenge" element={<Challenge />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/design-system" element={<Showcase />} />
          </Routes>
        </AppLayout>
      </Router>
    </QueryClientProvider>
  );
}

export default App;

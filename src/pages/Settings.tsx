import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { Button, Card, Toast } from '../components/atoms';
import {
  User, Bell, LayoutGrid,
  ArrowLeft, Save, ToggleLeft, ToggleRight, Sparkles, Check
} from 'lucide-react';

type SettingsTab = 'akun' | 'ai' | 'notif' | 'tampilan';

export const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateUserProfile } = useAppStore();

  const [activeTab, setActiveTab] = useState<SettingsTab>('akun');

  // Input states
  const [name, setName] = useState(user.name);
  const [selectedFocus, setSelectedFocus] = useState<string[]>(user.focusAreas);

  // AI Mentor Tone states
  const [mentorTone, setMentorTone] = useState<'akademik' | 'ramah' | 'kasual'>('ramah');

  // Notification toggles
  const [notifHarian, setNotifHarian] = useState(true);
  const [notifStreak, setNotifStreak] = useState(true);
  const [notifEmail, setNotifEmail] = useState(false);

  // Tampilan states
  const [darkMode, setDarkMode] = useState(false);
  const [compactMode, setCompactMode] = useState(false);

  // Toast states
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error' | 'info'>('success');
  const [toastOpen, setToastOpen] = useState(false);

  const triggerToast = (msg: string, type: 'success' | 'error' | 'info') => {
    setToastMessage(msg);
    setToastType(type);
    setToastOpen(true);
  };

  const focusOptions = ['Akademik', 'Kreatif', 'Jurnalistik', 'Bisnis', 'Umum'];

  const toggleFocusArea = (area: string) => {
    if (selectedFocus.includes(area)) {
      setSelectedFocus(selectedFocus.filter((a) => a !== area));
    } else {
      setSelectedFocus([...selectedFocus, area]);
    }
  };

  const handleSave = () => {
    if (!name.trim()) {
      triggerToast('Nama tidak boleh kosong.', 'error');
      return;
    }
    updateUserProfile(name.trim(), selectedFocus);
    triggerToast('Pengaturan berhasil disimpan! 🎉', 'success');
  };

  const TAB_MENU = [
    { id: 'akun', label: 'Profil & Akun', icon: <User className="w-4 h-4" /> },
    { id: 'ai', label: 'AI Mentor', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'notif', label: 'Notifikasi', icon: <Bell className="w-4 h-4" /> },
    { id: 'tampilan', label: 'Tampilan & Sistem', icon: <LayoutGrid className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-start max-w-screen-xl mx-auto w-full px-6 md:px-10 py-10">
      
      {/* ── Page Header ── */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2.5 rounded-full hover:bg-gray-200/50 bg-white border border-gray-200 text-gray-600 focus:outline-none shadow-sm transition-all hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-display font-extrabold text-2xl text-gray-900">Pengaturan</h1>
            <p className="font-body text-sm text-gray-500 mt-1">Konfigurasi akun, preferensi notifikasi, dan model bimbingan AI Mentor Anda</p>
          </div>
        </div>

        <Button
          variant="primary"
          onClick={handleSave}
          className="!px-5 shadow-md flex items-center gap-1.5"
        >
          <Save className="w-4 h-4 text-white" />
          Simpan Perubahan
        </Button>
      </div>

      {/* ── Desktop Settings Split Layout ── */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        
        {/* ── LEFT COLUMN: Tab Navigation ── */}
        <div className="md:col-span-1 flex flex-col gap-2 bg-white border border-gray-200/80 rounded-2xl p-4 shadow-sm">
          {TAB_MENU.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as SettingsTab)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-display font-bold text-left transition-all ${
                  isActive
                    ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/10'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* ── RIGHT COLUMN: Content Panel ── */}
        <div className="md:col-span-3 flex flex-col gap-6">
          
          {/* Akun & Profil Panel */}
          {activeTab === 'akun' && (
            <Card className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col gap-6">
              <div>
                <h3 className="font-display font-extrabold text-base text-gray-900">Profil & Akun</h3>
                <p className="font-body text-xs text-gray-400 mt-1">Sesuaikan informasi dasar dan area fokus kompetensi belajar Anda.</p>
              </div>

              <div className="border-t border-gray-100 pt-5 flex flex-col gap-5">
                {/* Name Input */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name-input" className="font-display text-xs font-extrabold text-gray-700 uppercase tracking-wider">Nama Lengkap</label>
                  <input
                    id="name-input"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masukkan nama Anda..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none font-body text-sm text-gray-900 placeholder-gray-400 leading-normal focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary bg-white shadow-sm"
                  />
                </div>

                {/* Focus Areas selection */}
                <div className="flex flex-col gap-3">
                  <label className="font-display text-xs font-extrabold text-gray-700 uppercase tracking-wider">Area Fokus Belajar</label>
                  <div className="flex flex-wrap gap-2.5">
                    {focusOptions.map((area) => {
                      const isChecked = selectedFocus.includes(area);
                      return (
                        <button
                          key={area}
                          onClick={() => toggleFocusArea(area)}
                          className={`px-4 py-2 text-xs font-display font-bold rounded-full border transition-all flex items-center gap-1.5 ${
                            isChecked
                              ? 'bg-brand-primary text-white border-brand-primary shadow-sm'
                              : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          <span>{area}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[10px] text-gray-400 leading-normal">Pilih satu atau beberapa aspek penulisan Bahasa Indonesia yang ingin diprioritaskan.</p>
                </div>
              </div>
            </Card>
          )}

          {/* AI Mentor Config Panel */}
          {activeTab === 'ai' && (
            <Card className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col gap-6">
              <div>
                <h3 className="font-display font-extrabold text-base text-gray-900">AI Mentor Tone</h3>
                <p className="font-body text-xs text-gray-400 mt-1">Konfigurasi gaya bahasa dan penekanan kritik evaluasi dari AI Mentor Anda.</p>
              </div>

              <div className="border-t border-gray-100 pt-5 flex flex-col gap-4">
                {[
                  { id: 'akademik', title: 'Akademik & Kritis 🎓', desc: 'Saran sangat objektif, ketat, berstandar format baku KBBI/PUEBI, cocok untuk penulis esai ilmiah.' },
                  { id: 'ramah', title: 'Ramah & Bimbingan (Rekomendasi) 🌟', desc: 'Gaya persuasif dan memotivasi, menyoroti aspek kesalahan dengan cara yang suportif.' },
                  { id: 'kasual', title: 'Kasual & Teman Belajar 💬', desc: 'Bahasa santai dan mudah dicerna, seperti berdiskusi dengan teman belajar penulisan biasa.' },
                ].map((tone) => (
                  <button
                    key={tone.id}
                    onClick={() => setMentorTone(tone.id as any)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-4 ${
                      mentorTone === tone.id
                        ? 'border-brand-primary bg-brand-xlight/15'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      mentorTone === tone.id ? 'border-brand-primary bg-brand-primary' : 'border-gray-300'
                    }`}>
                      {mentorTone === tone.id && (
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-display font-extrabold text-sm text-gray-900 leading-snug">{tone.title}</h4>
                      <p className="font-body text-xs text-gray-500 mt-1 leading-relaxed">{tone.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          )}

          {/* Notifikasi Panel */}
          {activeTab === 'notif' && (
            <Card className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col gap-6">
              <div>
                <h3 className="font-display font-extrabold text-base text-gray-900">Preferensi Notifikasi</h3>
                <p className="font-body text-xs text-gray-400 mt-1">Kelola bagaimana dan kapan VerbaAI mengirim pengingat belajar kepada Anda.</p>
              </div>

              <div className="border-t border-gray-100 pt-5 flex flex-col gap-4">
                {[
                  { label: 'Tantangan Harian Baru', desc: 'Kirim notifikasi saat misi harian baru dirilis setiap pagi.', state: notifHarian, setter: setNotifHarian },
                  { label: 'Pengingat Streak Belajar', desc: 'Ingatkan saya untuk menyelesaikan tulisan sebelum streak harian terputus.', state: notifStreak, setter: setNotifStreak },
                  { label: 'Laporan Perkembangan Bulanan (Email)', desc: 'Kirim laporan ringkasan mingguan/bulanan mengenai ejaan Anda ke email.', state: notifEmail, setter: setNotifEmail },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-6 p-3 rounded-xl hover:bg-gray-50 transition-all">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display font-extrabold text-sm text-gray-900 leading-snug">{item.label}</h4>
                      <p className="font-body text-xs text-gray-500 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                    <button
                      onClick={() => item.setter(!item.state)}
                      className="text-gray-400 hover:text-brand-primary transition-colors focus:outline-none"
                    >
                      {item.state ? (
                        <ToggleRight className="w-12 h-12 text-brand-primary" />
                      ) : (
                        <ToggleLeft className="w-12 h-12 text-gray-300" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Tampilan & Sistem Panel */}
          {activeTab === 'tampilan' && (
            <Card className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col gap-6">
              <div>
                <h3 className="font-display font-extrabold text-base text-gray-900">Tampilan & Sistem</h3>
                <p className="font-body text-xs text-gray-400 mt-1">Konfigurasi visual antarmuka sistem dan tema lembar kerja.</p>
              </div>

              <div className="border-t border-gray-100 pt-5 flex flex-col gap-4">
                {/* Dark Mode toggle */}
                <div className="flex items-center justify-between gap-6 p-3 rounded-xl hover:bg-gray-50 transition-all">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display font-extrabold text-sm text-gray-900 leading-snug">Mode Gelap (Dark Mode)</h4>
                    <p className="font-body text-xs text-gray-500 mt-0.5 leading-relaxed">Ubah warna visual latar belakang sistem menjadi gelap untuk kenyamanan mata.</p>
                  </div>
                  <button
                    onClick={() => {
                      setDarkMode(!darkMode);
                      triggerToast('Mode Gelap berhasil diubah!', 'info');
                    }}
                    className="text-gray-400 hover:text-brand-primary transition-colors focus:outline-none"
                  >
                    {darkMode ? (
                      <ToggleRight className="w-12 h-12 text-brand-primary" />
                    ) : (
                      <ToggleLeft className="w-12 h-12 text-gray-300" />
                    )}
                  </button>
                </div>

                {/* Compact Mode toggle */}
                <div className="flex items-center justify-between gap-6 p-3 rounded-xl hover:bg-gray-50 transition-all">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display font-extrabold text-sm text-gray-900 leading-snug">Lembar Kerja Kompak</h4>
                    <p className="font-body text-xs text-gray-500 mt-0.5 leading-relaxed">Gunakan font yang lebih padat di editor menulis untuk memaksimalkan area layar.</p>
                  </div>
                  <button
                    onClick={() => setCompactMode(!compactMode)}
                    className="text-gray-400 hover:text-brand-primary transition-colors focus:outline-none"
                  >
                    {compactMode ? (
                      <ToggleRight className="w-12 h-12 text-brand-primary" />
                    ) : (
                      <ToggleLeft className="w-12 h-12 text-gray-300" />
                    )}
                  </button>
                </div>
              </div>
            </Card>
          )}

        </div>

      </div>

      <Toast message={toastMessage} type={toastType} isOpen={toastOpen} onClose={() => setToastOpen(false)} />
    </div>
  );
};

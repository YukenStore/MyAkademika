import React, { useState, useEffect } from 'react';
import {
  X,
  Download,
  Smartphone,
  Monitor,
  Share,
  MoreVertical,
  PlusSquare,
  CheckCircle2,
  Zap,
  Maximize2,
  ShieldCheck,
} from 'lucide-react';
import {
  getPwaInstallState,
  subscribePwaInstall,
  promptPwaInstall,
} from '../utils/pwaInstall';

const PLATFORM_TABS = [
  { id: 'android', label: 'Android', icon: Smartphone },
  { id: 'ios', label: 'iPhone / iPad', icon: Share },
  { id: 'desktop', label: 'Komputer', icon: Monitor },
];

const PLATFORM_STEPS = {
  android: [
    {
      title: 'Buka menu browser di pojok kanan atas',
      desc: 'Ketuk ikon titik tiga (⋮) pada Chrome, Edge, atau browser Android lainnya.',
      icon: MoreVertical,
    },
    {
      title: 'Pilih "Install aplikasi" atau "Tambahkan ke layar utama"',
      desc: 'Browser akan menampilkan pilihan pemasangan pintasan aplikasi MyAkademika.',
      icon: Download,
    },
    {
      title: 'Ketuk "Install" untuk menyelesaikan',
      desc: 'Ikon MyAkademika akan langsung muncul di layar utama HP kamu.',
      icon: CheckCircle2,
    },
  ],
  ios: [
    {
      title: 'Buka MyAkademika di Safari',
      desc: 'Ketuk tombol Bagikan (ikon kotak dengan panah ke atas) di bilah bawah Safari.',
      icon: Share,
    },
    {
      title: 'Pilih "Tambahkan ke Layar Utama"',
      desc: 'Gulir menu ke bawah lalu ketuk opsi "Tambahkan ke Layar Utama" (Add to Home Screen).',
      icon: PlusSquare,
    },
    {
      title: 'Ketuk "Tambah" di pojok kanan atas',
      desc: 'MyAkademika siap dibuka langsung dari layar utama seperti aplikasi native.',
      icon: CheckCircle2,
    },
  ],
  desktop: [
    {
      title: 'Cari ikon Install di kolom alamat browser',
      desc: 'Pada Chrome atau Edge, klik ikon layar dengan panah bawah di sebelah kanan address bar.',
      icon: Download,
    },
    {
      title: 'Atau buka menu browser (⋮)',
      desc: 'Pilih "Simpan dan bagikan" → "Install MyAkademika" (atau "Aplikasi" → "Install situs ini").',
      icon: MoreVertical,
    },
    {
      title: 'Klik "Install" pada jendela konfirmasi',
      desc: 'Aplikasi akan terbuka di jendela tersendiri dan tersimpan di desktop / menu Start.',
      icon: CheckCircle2,
    },
  ],
};

/**
 * Modal Panduan & Instalasi PWA MyAkademika
 * Tampil jika browser tidak menyediakan dialog install otomatis (misal iOS Safari / Firefox / prompt belum aktif).
 */
const InstallAppModal = ({ isOpen, onClose }) => {
  const [pwaState, setPwaState] = useState(() => getPwaInstallState());
  const [activeTab, setActiveTab] = useState(() => getPwaInstallState().platform || 'android');
  const [isPrompting, setIsPrompting] = useState(false);

  useEffect(() => {
    const sync = (nextState) => setPwaState(nextState);
    sync(getPwaInstallState());
    return subscribePwaInstall(sync);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(getPwaInstallState().platform || 'android');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const steps = PLATFORM_STEPS[activeTab] || PLATFORM_STEPS.android;

  const handleDirectInstall = async () => {
    setIsPrompting(true);
    try {
      const result = await promptPwaInstall();
      if (result.outcome === 'accepted') {
        onClose();
      }
    } finally {
      setIsPrompting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-app-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl border-2 border-[#162E5B] shadow-2xl max-w-md w-full overflow-hidden relative animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Navy MyAkademika */}
        <div className="px-5 py-4 bg-gradient-to-r from-[#0B1A34] via-[#162E5B] to-[#1E3A8A] text-white flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/logo.png?v=2"
              alt="Logo MyAkademika"
              className="w-11 h-11 object-contain flex-shrink-0 drop-shadow"
            />
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300 block">
                Aplikasi Web (PWA)
              </span>
              <h3
                id="install-app-modal-title"
                className="text-sm sm:text-base font-bold text-white leading-snug"
              >
                Install MyAkademika
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-blue-100 hover:text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body Konten */}
        <div className="p-5 space-y-4">
          {/* Keunggulan Singkat */}
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 rounded-xl bg-blue-50 border border-blue-200/80 text-center">
              <Zap className="w-4 h-4 text-blue-600 mx-auto mb-1" />
              <span className="text-[10px] font-bold text-slate-700 block leading-tight">
                Akses 1 Ketukan
              </span>
            </div>
            <div className="p-2 rounded-xl bg-cyan-50 border border-cyan-200/80 text-center">
              <Maximize2 className="w-4 h-4 text-cyan-700 mx-auto mb-1" />
              <span className="text-[10px] font-bold text-slate-700 block leading-tight">
                Layar Penuh
              </span>
            </div>
            <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200/80 text-center">
              <ShieldCheck className="w-4 h-4 text-emerald-700 mx-auto mb-1" />
              <span className="text-[10px] font-bold text-slate-700 block leading-tight">
                Ringan &amp; Aman
              </span>
            </div>
          </div>

          {/* Status jika sudah terinstal */}
          {pwaState.isInstalled ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
              <div>
                <p className="text-xs sm:text-sm font-bold text-emerald-900">
                  MyAkademika sudah terinstal!
                </p>
                <p className="text-xs text-emerald-700 mt-0.5">
                  Kamu sedang membuka MyAkademika dalam mode aplikasi.
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Tab Pilihan Perangkat */}
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200">
                {PLATFORM_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-2 py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#162E5B] text-white shadow-sm'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Langkah Pemasangan */}
              <ol className="space-y-2.5">
                {steps.map((step, index) => {
                  const StepIcon = step.icon;
                  return (
                    <li
                      key={index}
                      className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80"
                    >
                      <div className="w-7 h-7 rounded-lg bg-[#162E5B] text-white flex items-center justify-center text-xs font-extrabold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <StepIcon className="w-3.5 h-3.5 text-blue-700 flex-shrink-0" />
                          <p className="text-xs font-bold text-slate-800 leading-snug">
                            {step.title}
                          </p>
                        </div>
                        <p className="text-[11px] text-slate-600 leading-relaxed mt-0.5">
                          {step.desc}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </>
          )}
        </div>

        {/* Footer Tombol Aksi */}
        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200/80 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
          >
            Tutup
          </button>
          {!pwaState.isInstalled && pwaState.canPrompt && (
            <button
              type="button"
              disabled={isPrompting}
              onClick={handleDirectInstall}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#162E5B] hover:bg-[#1E3A8A] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm disabled:opacity-60"
            >
              <Download className="w-4 h-4" />
              <span>{isPrompting ? 'Membuka...' : 'Install Sekarang'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default InstallAppModal;

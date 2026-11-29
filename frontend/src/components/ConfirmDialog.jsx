import React, { useState, useEffect, useCallback } from 'react';
import {
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Send,
  LogOut,
  Trash2,
  RotateCcw,
  X,
} from 'lucide-react';

const VARIANT_STYLES = {
  warning: {
    border: 'border-amber-500/80',
    headerBg: 'bg-gradient-to-r from-amber-50 to-orange-50/70 border-amber-200',
    iconBox: 'bg-amber-100 text-amber-700 border-amber-300',
    confirmBtn: 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/20',
    noteBox: 'bg-amber-50 border-amber-200 text-amber-900',
    noteIcon: 'text-amber-600',
  },
  danger: {
    border: 'border-rose-600/80',
    headerBg: 'bg-gradient-to-r from-rose-50 to-red-50/70 border-rose-200',
    iconBox: 'bg-rose-100 text-rose-700 border-rose-300',
    confirmBtn: 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/20',
    noteBox: 'bg-rose-50 border-rose-200 text-rose-900',
    noteIcon: 'text-rose-600',
  },
  emerald: {
    border: 'border-[#047857]',
    headerBg: 'bg-gradient-to-r from-[#ECFDF5] to-teal-50/70 border-[#A7F3D0]',
    iconBox: 'bg-[#D1FAE5] text-[#047857] border-[#6EE7B7]',
    confirmBtn: 'bg-[#047857] hover:bg-[#065F46] text-white shadow-emerald-700/20',
    noteBox: 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]',
    noteIcon: 'text-[#047857]',
  },
  rose: {
    border: 'border-[#881337]',
    headerBg: 'bg-gradient-to-r from-[#FFF1F2] to-rose-50/70 border-[#FECDD3]',
    iconBox: 'bg-[#FFE4E6] text-[#881337] border-[#FDA4AF]',
    confirmBtn: 'bg-[#881337] hover:bg-[#700D2B] text-white shadow-rose-900/20',
    noteBox: 'bg-[#FFF1F2] border-[#FECDD3] text-[#881337]',
    noteIcon: 'text-[#881337]',
  },
  amber: {
    border: 'border-[#C25E38]',
    headerBg: 'bg-gradient-to-r from-[#FAECE6] to-orange-50/70 border-[#F4D3C4]',
    iconBox: 'bg-[#F8DDD0] text-[#C25E38] border-[#EAB29E]',
    confirmBtn: 'bg-[#C25E38] hover:bg-[#A94D2B] text-white shadow-orange-700/20',
    noteBox: 'bg-[#FAECE6] border-[#F4D3C4] text-[#8A3C20]',
    noteIcon: 'text-[#C25E38]',
  },
  primary: {
    border: 'border-blue-600',
    headerBg: 'bg-gradient-to-r from-blue-50 to-indigo-50/70 border-blue-200',
    iconBox: 'bg-blue-100 text-blue-700 border-blue-300',
    confirmBtn: 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20',
    noteBox: 'bg-blue-50 border-blue-200 text-blue-900',
    noteIcon: 'text-blue-600',
  },
};

const ICON_MAP = {
  warning: AlertTriangle,
  submit: Send,
  exit: LogOut,
  delete: Trash2,
  reset: RotateCcw,
  check: CheckCircle2,
};

/**
 * Komponen Modal Konfirmasi Kustom Global (MyAkademika)
 * Menggantikan seluruh pop-up native browser agar tampilan konsisten & profesional.
 */
const ConfirmDialog = () => {
  const [dialog, setDialog] = useState(null);

  const handleClose = useCallback(
    (confirmed) => {
      if (!dialog) return;
      const resolver = dialog.resolve;
      setDialog(null);
      if (typeof resolver === 'function') {
        resolver(Boolean(confirmed));
      }
    },
    [dialog]
  );

  useEffect(() => {
    const onOpen = (event) => {
      const detail = event.detail;
      if (!detail) return;
      setDialog((prev) => {
        if (prev && typeof prev.resolve === 'function') {
          prev.resolve(false);
        }
        return detail;
      });
    };

    window.addEventListener('tka_confirm_dialog_open', onOpen);
    return () => {
      window.removeEventListener('tka_confirm_dialog_open', onOpen);
    };
  }, []);

  useEffect(() => {
    if (!dialog) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [dialog, handleClose]);

  if (!dialog) return null;

  const theme = VARIANT_STYLES[dialog.variant] || VARIANT_STYLES.primary;
  const IconComp = ICON_MAP[dialog.icon] || AlertTriangle;
  const stats = dialog.stats;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      onClick={() => handleClose(false)}
    >
      <div
        className={`bg-white rounded-2xl border-2 ${theme.border} shadow-2xl max-w-md w-full overflow-hidden relative animate-fade-in`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div
          className={`px-5 py-4 border-b ${theme.headerBg} flex items-start justify-between gap-3`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 shadow-2xs ${theme.iconBox}`}
            >
              <IconComp className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                MyAkademika
              </span>
              <h3
                id="confirm-dialog-title"
                className="text-sm sm:text-base font-bold text-slate-900 leading-snug"
              >
                {dialog.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleClose(false)}
            aria-label="Tutup"
            className="w-7 h-7 rounded-lg bg-white/80 hover:bg-white text-slate-500 hover:text-slate-800 border border-slate-200 flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body Konten */}
        <div className="p-5 space-y-3.5">
          {/* Ringkasan Jumlah Soal Terjawab & Belum Dijawab (khusus kumpul soal) */}
          {stats && typeof stats.total === 'number' && (
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">
                  Sudah Dijawab
                </span>
                <span className="text-base sm:text-lg font-extrabold text-emerald-800">
                  {stats.answered} / {stats.total}
                </span>
              </div>
              <div
                className={`p-2.5 rounded-xl border text-center ${
                  stats.unanswered > 0
                    ? 'bg-amber-50 border-amber-300'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider block ${
                    stats.unanswered > 0 ? 'text-amber-700' : 'text-slate-500'
                  }`}
                >
                  Belum Dijawab
                </span>
                <span
                  className={`text-base sm:text-lg font-extrabold ${
                    stats.unanswered > 0 ? 'text-amber-800' : 'text-slate-700'
                  }`}
                >
                  {stats.unanswered} Soal
                </span>
              </div>
            </div>
          )}

          {/* Pesan Utama */}
          {dialog.message && (
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line font-medium">
              {dialog.message}
            </p>
          )}

          {/* Catatan Peringatan / Dampak */}
          {dialog.warningNote && (
            <div
              className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 ${theme.noteBox}`}
            >
              <AlertCircle
                className={`w-4 h-4 flex-shrink-0 mt-0.5 ${theme.noteIcon}`}
              />
              <span className="whitespace-pre-line font-medium">
                {dialog.warningNote}
              </span>
            </div>
          )}
        </div>

        {/* Footer Tombol Aksi */}
        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200/80 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2">
          {!dialog.hideCancel && (
            <button
              type="button"
              onClick={() => handleClose(false)}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-semibold text-xs sm:text-sm transition-colors cursor-pointer active:scale-98"
            >
              {dialog.cancelText}
            </button>
          )}
          <button
            type="button"
            onClick={() => handleClose(true)}
            className={`w-full sm:w-auto px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer shadow-sm active:scale-98 ${theme.confirmBtn}`}
          >
            {dialog.confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;

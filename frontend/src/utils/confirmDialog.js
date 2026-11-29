/**
 * Helper global untuk menampilkan modal konfirmasi kustom MyAkademika
 * menggantikan dialog bawaan browser (window.confirm / window.alert).
 *
 * Contoh penggunaan:
 *   const ok = await showConfirmDialog({
 *     title: 'Kumpulkan Jawaban?',
 *     message: 'Semua soal sudah terisi. Yakin mau kumpulkan sekarang?',
 *     confirmText: 'Ya, Kumpulkan',
 *     cancelText: 'Cek Ulang',
 *     variant: 'emerald',
 *     icon: 'submit',
 *   });
 */
export const showConfirmDialog = (options = {}) => {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') {
      resolve(false);
      return;
    }

    const detail = {
      title: options.title || 'Konfirmasi',
      message: options.message || '',
      warningNote: options.warningNote || '',
      stats: options.stats || null,
      confirmText: options.confirmText || 'Ya, Lanjutkan',
      cancelText: options.cancelText || 'Batal',
      variant: options.variant || 'primary', // 'primary' | 'warning' | 'danger' | 'emerald' | 'rose' | 'amber'
      icon: options.icon || 'warning', // 'submit' | 'warning' | 'exit' | 'delete' | 'reset' | 'check'
      hideCancel: Boolean(options.hideCancel),
      resolve,
    };

    window.dispatchEvent(
      new CustomEvent('tka_confirm_dialog_open', { detail })
    );
  });
};

export default showConfirmDialog;

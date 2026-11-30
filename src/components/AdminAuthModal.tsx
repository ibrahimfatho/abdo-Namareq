import { useState } from 'react';
import { Loader2, Lock, LogOut, ShieldCheck, X } from 'lucide-react';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, checkIsUserAdmin, googleProvider } from '../firebase';

interface AdminAuthModalProps {
  open: boolean;
  isAdmin: boolean;
  userEmail: string | null;
  onClose: () => void;
  onAdminVerified: () => void;
  onAdminSignedOut: () => void;
}

export function AdminAuthModal({
  open,
  isAdmin,
  userEmail,
  onClose,
  onAdminVerified,
  onAdminSignedOut,
}: AdminAuthModalProps) {
  const [busy, setBusy] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  if (!open) {
    return null;
  }

  const handleGoogleSignIn = async () => {
    setBusy(true);
    setErrorText(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const allowed = await checkIsUserAdmin(result.user);
      if (!allowed) {
        await signOut(auth);
        setErrorText(
          'عذراً، هذا الحساب غير مصرح له بإدارة الدعوة أو حذف التهاني.',
        );
        return;
      }
      onAdminVerified();
      onClose();
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: string }).code)
          : '';
      if (code === 'auth/popup-closed-by-user') {
        setErrorText('تم إغلاق نافذة تسجيل الدخول قبل إتمام العملية.');
      } else {
        setErrorText('تعذّر تسجيل الدخول بحساب Google. حاول مرة أخرى.');
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setBusy(true);
    setErrorText(null);
    try {
      await signOut(auth);
      onAdminSignedOut();
      onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="إدارة الدعوة"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041936]/55 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-sm overflow-hidden rounded-[26px] bg-white text-right shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#EFECE6] px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#062853]/10 text-[#062853]">
              {isAdmin ? (
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Lock className="h-4 w-4" aria-hidden="true" />
              )}
            </span>
            <h2 className="font-display-arabic text-xl font-bold text-[#062853]">
              إدارة الدعوة
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#64748B] hover:bg-[#F5F2EC]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 px-5 py-5">
          {isAdmin ? (
            <>
              <div className="rounded-2xl border border-[#E5D3B3]/80 bg-[#FAF7F2] px-4 py-3.5">
                <p className="text-xs font-bold text-[#062853]">
                  وضع المشرف مفعّل حالياً
                </p>
                {userEmail ? (
                  <p
                    dir="ltr"
                    className="mt-1 text-left text-[11px] text-[#5F6C80]"
                  >
                    {userEmail}
                  </p>
                ) : null}
                <p className="mt-2 text-[11px] leading-relaxed text-[#5F6C80]">
                  يمكنك الآن تعديل بيانات الدعوة وحذف أي تهنئة من سجل التهاني.
                  الضيوف لا تظهر لهم هذه الخيارات.
                </p>
              </div>

              <button
                type="button"
                disabled={busy}
                onClick={handleSignOut}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#DFD9CE] bg-white px-5 py-2.5 text-xs font-bold text-[#B91C1C] transition-colors hover:bg-red-50 disabled:opacity-60"
              >
                {busy ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                )}
                <span>تسجيل الخروج وقفل وضع الإدارة</span>
              </button>
            </>
          ) : (
            <>
              <p className="text-xs leading-relaxed text-[#5F6C80]">
                هذه اللوحة مخصصة لصاحب الدعوة فقط للتحكم في سجل التهاني وتعديل
                تفاصيل الدعوة. سجّل الدخول بحساب المشرف للمتابعة.
              </p>

              {errorText ? (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-[#B91C1C]"
                >
                  {errorText}
                </p>
              ) : null}

              <button
                type="button"
                disabled={busy}
                onClick={handleGoogleSignIn}
                className="flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-full bg-[#062853] px-5 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#0A356D] disabled:opacity-60"
              >
                {busy ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Lock className="h-4 w-4 text-[#E5D3B3]" aria-hidden="true" />
                )}
                <span>تسجيل الدخول كمشرف عبر Google</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

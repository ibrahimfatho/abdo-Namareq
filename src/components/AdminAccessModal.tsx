import { useState } from 'react';
import type { User } from 'firebase/auth';
import { signInWithPopup, signOut } from 'firebase/auth';
import {
  CheckCircle2,
  Loader2,
  Lock,
  LogOut,
  Pencil,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { auth, googleProvider } from '../firebase';

interface AdminAccessModalProps {
  open: boolean;
  user: User | null;
  isAdmin: boolean;
  authLoading: boolean;
  onClose: () => void;
  onOpenCustomize: () => void;
}

export function AdminAccessModal({
  open,
  user,
  isAdmin,
  authLoading,
  onClose,
  onOpenCustomize,
}: AdminAccessModalProps) {
  const [busy, setBusy] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  if (!open) {
    return null;
  }

  const handleGoogleSignIn = async () => {
    setBusy(true);
    setErrorText(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const msg = error instanceof Error ? error.message : '';
      if (msg.includes('popup-closed-by-user')) {
        setErrorText('تم إغلاق نافذة تسجيل الدخول قبل إتمام العملية.');
      } else if (msg.includes('popup-blocked')) {
        setErrorText(
          'المتصفح حظر النافذة المنبثقة. يُرجى السماح بالنوافذ المنبثقة ثم المحاولة مجدداً.',
        );
      } else {
        setErrorText('تعذّر تسجيل الدخول بحساب Google. يُرجى المحاولة مجدداً.');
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
      onClose();
    } catch {
      setErrorText('حدث خطأ أثناء تسجيل الخروج.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="لوحة إدارة الدعوة"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041936]/55 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-sm overflow-hidden rounded-[26px] bg-white text-right shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#EFECE6] px-5 py-4">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-[#C5A059]" aria-hidden="true" />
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
          {authLoading ? (
            <div className="flex items-center justify-center gap-2 py-6 text-xs text-[#5F6C80]">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>جاري التحقق من صلاحيات المشرف...</span>
            </div>
          ) : isAdmin && user ? (
            <>
              <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-emerald-900">
                    وضع المشرف مفعّل
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-emerald-800/80" dir="ltr">
                    {user.email}
                  </p>
                </div>
              </div>

              <ul className="space-y-2 text-xs leading-relaxed text-[#475569]">
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#062853]"
                    aria-hidden="true"
                  />
                  <span>أزرار حذف التعليقات مفعّلة لك وحدك في سجل التهاني.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#062853]"
                    aria-hidden="true"
                  />
                  <span>زر «تعديل البيانات» متاح لك وحدك ويُحفظ لجميع الضيوف.</span>
                </li>
              </ul>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCustomize();
                  }}
                  className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#062853] px-5 py-2.5 text-xs font-medium text-white shadow-sm hover:bg-[#0A356D]"
                >
                  <Pencil className="h-3.5 w-3.5 text-[#E5D3B3]" aria-hidden="true" />
                  <span>فتح تعديل بيانات الدعوة</span>
                </button>

                <button
                  type="button"
                  disabled={busy}
                  onClick={handleSignOut}
                  className="flex w-full min-h-[42px] items-center justify-center gap-2 rounded-full border border-[#DFD9CE] bg-[#FAF8F4] px-5 py-2 text-xs font-medium text-[#5F6C80] hover:bg-[#F1ECE4] hover:text-[#062853] disabled:opacity-60"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>تسجيل الخروج من وضع المشرف</span>
                </button>
              </div>
            </>
          ) : user ? (
            <>
              <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-3.5">
                <ShieldAlert
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-amber-950">
                    حساب غير مصرح له بالإدارة
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-amber-900/85">
                    الحساب المسجّل حالياً (
                    <span dir="ltr" className="font-medium">
                      {user.email}
                    </span>
                    ) لا يملك صلاحية تعديل الدعوة أو حذف التعليقات.
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={busy}
                onClick={handleSignOut}
                className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#062853] px-5 py-2.5 text-xs font-medium text-white shadow-sm hover:bg-[#0A356D] disabled:opacity-60"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>تسجيل الخروج والتبديل لحساب المشرف</span>
              </button>
            </>
          ) : (
            <>
              <p className="text-xs leading-relaxed text-[#5F6C80]">
                تم قفل التعديل وحذف التعليقات عن جميع الزوار. سجّل الدخول بحساب
                المشرف عبر Google للتحكم في سجل التهاني أو تحديث بيانات الدعوة.
              </p>

              <button
                type="button"
                disabled={busy}
                onClick={handleGoogleSignIn}
                className="flex w-full min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#062853] px-5 py-2.5 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#0A356D] disabled:opacity-60"
              >
                {busy ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Lock className="h-3.5 w-3.5 text-[#E5D3B3]" aria-hidden="true" />
                )}
                <span>تسجيل الدخول بحساب المشرف (Google)</span>
              </button>
            </>
          )}

          {errorText ? (
            <p role="alert" className="text-center text-xs font-medium text-[#B91C1C]">
              {errorText}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

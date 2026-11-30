import { Download, Music, Pencil, ShieldCheck, Volume2 } from 'lucide-react';

interface BottomActionBarProps {
  isAdmin: boolean;
  isPlaying: boolean;
  onToggleMusic: () => void;
  onOpenSave: () => void;
  onOpenCustomize: () => void;
  onOpenAdminPanel: () => void;
}

export function BottomActionBar({
  isAdmin,
  isPlaying,
  onToggleMusic,
  onOpenSave,
  onOpenCustomize,
  onOpenAdminPanel,
}: BottomActionBarProps) {
  return (
    <>
      {/* Fixed Bottom-Right Circular Music Toggle matching shahd-essmat0.ai.studio */}
      <div className="fixed bottom-4 right-4 z-40">
        <button
          type="button"
          aria-pressed={isPlaying}
          aria-label={isPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}
          title={isPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}
          onClick={onToggleMusic}
          className={`group relative flex h-11 w-11 items-center justify-center rounded-full shadow-[0_6px_20px_rgba(6,40,83,0.28)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#062853] focus-visible:ring-offset-2 ${
            isPlaying
              ? 'border border-[#C5A059] bg-white text-[#062853] ring-2 ring-[#C5A059]/35 hover:bg-[#062853] hover:text-white'
              : 'border border-[#062853]/15 bg-white/95 text-[#062853] hover:bg-[#062853] hover:text-white'
          }`}
        >
          {isPlaying ? (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Music className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Fixed Bottom-Left Action Pills matching shahd-essmat0.ai.studio (Edit strictly Admin-only) */}
      <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2">
        <button
          type="button"
          aria-label="تحميل الدعوة كصورة أو فيديو"
          onClick={onOpenSave}
          className="flex h-11 shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-[#062853] px-4 font-tajawal text-xs font-medium text-white shadow-[0_6px_20px_rgba(6,40,83,0.28)] transition-all duration-200 hover:bg-[#0A3873] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#062853] focus-visible:ring-offset-2 whitespace-nowrap"
        >
          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>حفظ الدعوة</span>
        </button>

        {isAdmin ? (
          <>
            <button
              type="button"
              aria-label="تعديل بيانات الدعوة"
              onClick={onOpenCustomize}
              className="flex h-11 shrink-0 items-center gap-1.5 rounded-full border border-[#062853]/15 bg-white/95 px-3.5 font-tajawal text-xs font-medium text-[#062853] shadow-[0_6px_20px_rgba(6,40,83,0.16)] transition-all duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#062853] focus-visible:ring-offset-2 whitespace-nowrap"
            >
              <Pencil className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>تعديل البيانات</span>
            </button>

            <button
              type="button"
              aria-label="إعدادات المشرف وتسجيل الخروج"
              title="وضع المشرف"
              onClick={onOpenAdminPanel}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C5A059]/70 bg-white/95 text-[#9A7A3B] shadow-[0_6px_20px_rgba(6,40,83,0.16)] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#062853]"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>
    </>
  );
}

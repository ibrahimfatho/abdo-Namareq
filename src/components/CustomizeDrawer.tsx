import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Loader2, RotateCcw, Upload, X } from 'lucide-react';
import type { InvitationConfig } from '../types/invitation';

interface CustomizeDrawerProps {
  open: boolean;
  config: InvitationConfig;
  onClose: () => void;
  onSave: (next: InvitationConfig) => Promise<void>;
  onReset: () => Promise<void>;
}

async function compressImageFileToDataUrl(
  file: File,
  maxWidth: number,
): Promise<string> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Failed to decode image'));
      el.src = objectUrl;
    });

    const scale = Math.min(1, maxWidth / Math.max(1, img.width));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas unavailable');
    }
    ctx.drawImage(img, 0, 0, width, height);
    return canvas.toDataURL('image/jpeg', 0.78);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

type EditorTab = 'names' | 'schedule' | 'media';

export function CustomizeDrawer({
  open,
  config,
  onClose,
  onSave,
  onReset,
}: CustomizeDrawerProps) {
  const [draft, setDraft] = useState<InvitationConfig>(config);
  const [activeTab, setActiveTab] = useState<EditorTab>('names');
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  if (!open) {
    return null;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    setSaveError(null);
    try {
      await onSave({
        ...draft,
        mainNames: `${draft.groomShortName} & ${draft.brideShortName}`,
      });
      onClose();
    } catch {
      setSaveError(
        'تعذّر حفظ التغييرات. تأكد من تسجيل الدخول بحساب المشرف ثم حاول مجدداً.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handlePhotoUpload =
    (field: 'bridePhotoUrl' | 'groomPhotoUrl' | 'couplePhotoUrl') =>
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;
      setSaveError(null);
      try {
        const maxWidth = field === 'couplePhotoUrl' ? 680 : 480;
        const compressed = await compressImageFileToDataUrl(file, maxWidth);
        setDraft((prev) => ({ ...prev, [field]: compressed }));
      } catch {
        setSaveError('تعذّر قراءة الصورة المختارة. يُرجى اختيار صورة بصيغة JPG أو PNG.');
      }
    };

  const tabs: Array<{ id: EditorTab; label: string }> = [
    { id: 'names', label: 'الأسماء والنصوص' },
    { id: 'schedule', label: 'الموعد والخريطة' },
    { id: 'media', label: 'الصور والموسيقى' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="تعديل بيانات الدعوة"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#041936]/55 backdrop-blur-xs sm:items-center sm:p-4"
    >
      <div className="flex max-h-[90dvh] w-full max-w-md flex-col overflow-hidden rounded-t-[28px] bg-[#F7F4EF] text-right shadow-2xl sm:rounded-[28px]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E7E1D6] bg-white px-5 py-4">
          <h2 className="font-display-arabic text-xl font-bold text-[#062853]">
            تعديل بيانات الدعوة
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#5F6C80] hover:bg-[#F2EFE9]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* 3-Tab Segmented Navigation matching shahd-essmat0.ai.studio */}
        <div className="grid grid-cols-3 gap-1.5 border-b border-[#E7E1D6] bg-white/80 px-4 py-2.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] rounded-xl px-2 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#062853] text-white shadow-xs'
                  : 'text-[#5F6C80] hover:bg-[#F2EFE9] hover:text-[#062853]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 text-sm">
            {activeTab === 'names' ? (
              <>
                <div className="grid grid-cols-3 gap-2.5">
                  <div>
                    <label
                      htmlFor="edit-eyebrow"
                      className="block text-[11px] font-medium text-[#5F6C80]"
                    >
                      العنوان العلوي
                    </label>
                    <input
                      id="edit-eyebrow"
                      type="text"
                      value={draft.coverEyebrow}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, coverEyebrow: e.target.value }))
                      }
                      className="mt-1 w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-white px-2.5 py-1.5 text-xs text-[#062853]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="edit-bride-short"
                      className="block text-[11px] font-medium text-[#5F6C80]"
                    >
                      اسم العروس (مختصر)
                    </label>
                    <input
                      id="edit-bride-short"
                      type="text"
                      value={draft.brideShortName}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, brideShortName: e.target.value }))
                      }
                      className="mt-1 w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-white px-2.5 py-1.5 text-xs text-[#062853]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="edit-groom-short"
                      className="block text-[11px] font-medium text-[#5F6C80]"
                    >
                      اسم العريس (مختصر)
                    </label>
                    <input
                      id="edit-groom-short"
                      type="text"
                      value={draft.groomShortName}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, groomShortName: e.target.value }))
                      }
                      className="mt-1 w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-white px-2.5 py-1.5 text-xs text-[#062853]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="edit-hero-headline"
                    className="block text-[11px] font-medium text-[#5F6C80]"
                  >
                    عنوان بطاقة الدعوة
                  </label>
                  <input
                    id="edit-hero-headline"
                    type="text"
                    value={draft.heroHeadline}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, heroHeadline: e.target.value }))
                    }
                    className="mt-1 w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-white px-3 py-1.5 text-xs text-[#062853]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#E7E1D6] bg-white/70 p-3">
                  <div className="space-y-2">
                    <p className="text-[11px] font-bold text-[#062853]">
                      عائلة العريس (العمود الأيمن)
                    </p>
                    <input
                      type="text"
                      aria-label="لقب عائلة العريس"
                      value={draft.familyOneLabel}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, familyOneLabel: e.target.value }))
                      }
                      placeholder="آل المرحوم"
                      className="w-full min-h-[38px] rounded-lg border border-[#DFD9CE] bg-white px-2.5 py-1.5 text-xs text-[#062853]"
                    />
                    <input
                      type="text"
                      aria-label="اسم عائلة العريس"
                      value={draft.familyOneName}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, familyOneName: e.target.value }))
                      }
                      placeholder="اسم العائلة"
                      className="w-full min-h-[38px] rounded-lg border border-[#DFD9CE] bg-white px-2.5 py-1.5 text-xs text-[#062853]"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-[11px] font-bold text-[#062853]">
                      عائلة العروس (العمود الأيسر)
                    </p>
                    <input
                      type="text"
                      aria-label="لقب عائلة العروس"
                      value={draft.familyTwoLabel}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, familyTwoLabel: e.target.value }))
                      }
                      placeholder="آل"
                      className="w-full min-h-[38px] rounded-lg border border-[#DFD9CE] bg-white px-2.5 py-1.5 text-xs text-[#062853]"
                    />
                    <input
                      type="text"
                      aria-label="اسم عائلة العروس"
                      value={draft.familyTwoName}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, familyTwoName: e.target.value }))
                      }
                      placeholder="اسم العائلة"
                      className="w-full min-h-[38px] rounded-lg border border-[#DFD9CE] bg-white px-2.5 py-1.5 text-xs text-[#062853]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="edit-poem"
                    className="block text-[11px] font-medium text-[#5F6C80]"
                  >
                    النص الشعري / الإهداء
                  </label>
                  <textarea
                    id="edit-poem"
                    rows={3}
                    value={draft.invitationMessage}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        invitationMessage: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-[#DFD9CE] bg-white px-3 py-2 text-xs leading-relaxed text-[#062853]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="edit-subtitle"
                      className="block text-[11px] font-medium text-[#5F6C80]"
                    >
                      مقدمة الدعوة
                    </label>
                    <input
                      id="edit-subtitle"
                      type="text"
                      value={draft.subtitle}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, subtitle: e.target.value }))
                      }
                      className="mt-1 w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-white px-3 py-1.5 text-xs text-[#062853]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="edit-occasion"
                      className="block text-[11px] font-medium text-[#5F6C80]"
                    >
                      مسمى المناسبة
                    </label>
                    <input
                      id="edit-occasion"
                      type="text"
                      value={draft.occasionTitle}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, occasionTitle: e.target.value }))
                      }
                      className="mt-1 w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-white px-3 py-1.5 text-xs text-[#062853]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="edit-bride-full"
                      className="block text-[11px] font-medium text-[#5F6C80]"
                    >
                      اسم العروس الكامل
                    </label>
                    <input
                      id="edit-bride-full"
                      type="text"
                      value={draft.brideFullName}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, brideFullName: e.target.value }))
                      }
                      className="mt-1 w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-white px-3 py-1.5 text-xs text-[#062853]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="edit-bride-sub"
                      className="block text-[11px] font-medium text-[#5F6C80]"
                    >
                      لقب العروس
                    </label>
                    <input
                      id="edit-bride-sub"
                      type="text"
                      value={draft.brideSubtitle}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, brideSubtitle: e.target.value }))
                      }
                      className="mt-1 w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-white px-3 py-1.5 text-xs text-[#062853]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="edit-groom-full"
                      className="block text-[11px] font-medium text-[#5F6C80]"
                    >
                      اسم العريس الكامل
                    </label>
                    <input
                      id="edit-groom-full"
                      type="text"
                      value={draft.groomFullName}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, groomFullName: e.target.value }))
                      }
                      className="mt-1 w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-white px-3 py-1.5 text-xs text-[#062853]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="edit-groom-sub"
                      className="block text-[11px] font-medium text-[#5F6C80]"
                    >
                      لقب العريس
                    </label>
                    <input
                      id="edit-groom-sub"
                      type="text"
                      value={draft.groomSubtitle}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, groomSubtitle: e.target.value }))
                      }
                      className="mt-1 w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-white px-3 py-1.5 text-xs text-[#062853]"
                    />
                  </div>
                </div>
              </>
            ) : null}

            {activeTab === 'schedule' ? (
              <>
                <div>
                  <label
                    htmlFor="edit-ceremony-heading"
                    className="block text-[11px] font-medium text-[#5F6C80]"
                  >
                    عنوان بطاقة الموعد
                  </label>
                  <input
                    id="edit-ceremony-heading"
                    type="text"
                    value={draft.ceremonyHeading}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, ceremonyHeading: e.target.value }))
                    }
                    className="mt-1 w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-white px-3 py-1.5 text-xs text-[#062853]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="edit-date-iso"
                      className="block text-[11px] font-medium text-[#5F6C80]"
                    >
                      تاريخ ووقت المناسبة (ISO)
                    </label>
                    <input
                      id="edit-date-iso"
                      type="text"
                      dir="ltr"
                      value={draft.eventDateISO}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, eventDateISO: e.target.value }))
                      }
                      className="mt-1 w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-white px-3 py-1.5 text-left text-xs text-[#062853]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="edit-time"
                      className="block text-[11px] font-medium text-[#5F6C80]"
                    >
                      وقت الاستقبال
                    </label>
                    <input
                      id="edit-time"
                      type="text"
                      dir="ltr"
                      value={draft.eventTime}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, eventTime: e.target.value }))
                      }
                      className="mt-1 w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-white px-3 py-1.5 text-left text-xs text-[#062853]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="edit-venue"
                    className="block text-[11px] font-medium text-[#5F6C80]"
                  >
                    عنوان المكان المعروض
                  </label>
                  <input
                    id="edit-venue"
                    type="text"
                    value={draft.venueName}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, venueName: e.target.value }))
                    }
                    className="mt-1 w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-white px-3 py-1.5 text-xs text-[#062853]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-map-query"
                    className="block text-[11px] font-medium text-[#5F6C80]"
                  >
                    اسم الموقع على الخريطة (للبحث والتوجيه)
                  </label>
                  <input
                    id="edit-map-query"
                    type="text"
                    dir="ltr"
                    value={draft.mapQuery}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        mapQuery: e.target.value,
                        googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.target.value)}`,
                      }))
                    }
                    className="mt-1 w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-white px-3 py-1.5 text-left text-xs text-[#062853]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-footer-note"
                    className="block text-[11px] font-medium text-[#5F6C80]"
                  >
                    عبارة الغلاف والختام
                  </label>
                  <input
                    id="edit-footer-note"
                    type="text"
                    value={draft.coverFooterNote}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, coverFooterNote: e.target.value }))
                    }
                    className="mt-1 w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-white px-3 py-1.5 text-xs text-[#062853]"
                  />
                </div>
              </>
            ) : null}

            {activeTab === 'media' ? (
              <>
                <div className="space-y-3">
                  {(
                    [
                      {
                        field: 'couplePhotoUrl' as const,
                        label: 'الصورة الرئيسية للعروسين',
                      },
                      {
                        field: 'bridePhotoUrl' as const,
                        label: 'صورة العروس (داخل الظرف)',
                      },
                      {
                        field: 'groomPhotoUrl' as const,
                        label: 'صورة العريس (داخل الظرف)',
                      },
                    ] as const
                  ).map((item) => (
                    <div
                      key={item.field}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#E7E1D6] bg-white p-3"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={draft[item.field]}
                          alt={item.label}
                          referrerPolicy="no-referrer"
                          className="h-12 w-10 rounded-lg border border-[#E7E1D6] object-cover object-top"
                        />
                        <span className="text-xs font-medium text-[#062853]">
                          {item.label}
                        </span>
                      </div>
                      <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#DFD9CE] bg-[#FAF8F4] px-3 py-1.5 text-[11px] font-medium text-[#062853] hover:bg-[#EFECE6]">
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>تغيير الصورة</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload(item.field)}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 rounded-2xl border border-[#E7E1D6] bg-white p-3.5">
                  <label
                    htmlFor="edit-audio-url"
                    className="block text-xs font-bold text-[#062853]"
                  >
                    الموسيقى الخلفية (رابط يوتيوب أو MP3)
                  </label>
                  <input
                    id="edit-audio-url"
                    type="text"
                    dir="ltr"
                    maxLength={2000}
                    placeholder="https://www.youtube.com/watch?v=... أو رابط MP3"
                    value={draft.audioUrl}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, audioUrl: e.target.value }))
                    }
                    className="w-full min-h-[40px] rounded-xl border border-[#DFD9CE] bg-[#FAF8F4] px-3 py-1.5 text-left text-xs text-[#062853]"
                  />
                  {draft.audioUrl ? (
                    <div className="flex justify-end pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((p) => ({ ...p, audioUrl: '' }))
                        }
                        className="text-[11px] font-medium text-[#64748B] underline hover:text-[#062853]"
                      >
                        استخدام اللحن المدمج
                      </button>
                    </div>
                  ) : null}
                  <p className="text-[11px] leading-relaxed text-[#64748B]">
                    يدعم روابط YouTube وملفات MP3 المباشرة، ومع تركه فارغاً يعمل لحن زفاف هادئ مدمج لجميع الضيوف.
                  </p>
                </div>
              </>
            ) : null}

            {saveError ? (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-[#B91C1C]"
              >
                {saveError}
              </p>
            ) : null}
          </div>

          {/* Sticky Footer Actions matching shahd-essmat0.ai.studio */}
          <div className="flex items-center justify-between gap-2 border-t border-[#E7E1D6] bg-white px-5 py-3.5">
            <button
              type="button"
              disabled={isSaving}
              onClick={async () => {
                setIsSaving(true);
                setSaveError(null);
                try {
                  await onReset();
                  onClose();
                } catch {
                  setSaveError('تعذّر استعادة الإعدادات الافتراضية.');
                } finally {
                  setIsSaving(false);
                }
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#DFD9CE] bg-white px-3.5 py-2 text-xs font-medium text-[#5F6C80] hover:text-[#062853] disabled:opacity-60"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>استعادة الافتراضي</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={isSaving}
                onClick={onClose}
                className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#DFD9CE] px-4 py-2 text-xs font-medium text-[#5F6C80] hover:text-[#062853] disabled:opacity-60"
              >
                إغلاق
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#062853] px-5 py-2 text-xs font-medium text-white shadow-sm hover:bg-[#0A356D] disabled:opacity-60"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    <span>جاري الحفظ...</span>
                  </>
                ) : (
                  <span>حفظ التغييرات</span>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

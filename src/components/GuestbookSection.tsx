import { useState, type FormEvent } from 'react';
import { Check, Loader2, ShieldCheck, Trash2 } from 'lucide-react';
import type { GuestWish } from '../types/invitation';
import { validateRsvpForm } from '../utils/invitation';
import { HydrangeaCluster } from './BotanicalDecor';

interface GuestbookSectionProps {
  wishes: GuestWish[];
  canModerate: boolean;
  onAddWish: (author: string, message: string) => Promise<void>;
  onDeleteWish: (id: string) => Promise<void>;
}

export function GuestbookSection({
  wishes,
  canModerate,
  onAddWish,
  onDeleteWish,
}: GuestbookSectionProps) {
  const [guestName, setGuestName] = useState('');
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [justSubmitted, setJustSubmitted] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateRsvpForm({
      guestName,
      attendance: 'attending',
      guestCount: 1,
      message,
      requireMessage: true,
    });

    if (!validation.valid) {
      setErrorMessage(validation.error ?? 'يُرجى تعبئة الحقول المطلوبة.');
      return;
    }

    setErrorMessage(null);
    setSubmitting(true);
    try {
      await onAddWish(
        validation.trimmedName.slice(0, 80),
        validation.trimmedMessage.slice(0, 500),
      );
      setGuestName('');
      setMessage('');
      setJustSubmitted(true);
      window.setTimeout(() => setJustSubmitted(false), 3200);
    } catch {
      setErrorMessage('تعذّر إرسال التهنئة حالياً. يُرجى المحاولة مرة أخرى.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!canModerate) return;
    setDeletingId(id);
    try {
      await onDeleteWish(id);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section
      aria-label="شاركونا الفرحة"
      className="relative px-4 py-4"
    >
      <div className="ivory-card-surface relative overflow-visible rounded-[26px] px-5 pt-8 pb-12">
        {/* Bottom-right signature Hydrangea corner bouquet */}
        <HydrangeaCluster className="absolute -right-7 -bottom-10 z-20 h-26 w-26 -rotate-12" />

        {/* Heading in Amiri Bold */}
        <div className="mb-6 text-center">
          <h2 className="font-display-arabic text-[2rem] font-bold text-[#062853]">
            شاركونا الفرحة
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-2 h-px w-16 bg-gradient-to-r from-transparent via-[#C5A059]/70 to-transparent"
          />
        </div>

        {/* Clean 2-field congratulatory form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-3.5 text-right"
        >
          <div>
            <label htmlFor="guestbook-name" className="sr-only">
              أدخل اسمك
            </label>
            <input
              id="guestbook-name"
              name="guestName"
              type="text"
              autoComplete="name"
              maxLength={80}
              required
              disabled={submitting}
              value={guestName}
              onChange={(e) => {
                setGuestName(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder="أدخل اسمك*"
              className="w-full min-h-[46px] rounded-[10px] border border-[#CBD5E1] bg-white px-4 py-2.5 font-tajawal text-sm text-[#062853] placeholder:text-[#94A3B8] transition-colors focus:border-[#062853] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#062853]/15 disabled:opacity-60"
            />
          </div>

          <div>
            <label htmlFor="guestbook-message" className="sr-only">
              اكتب تهنئتك
            </label>
            <textarea
              id="guestbook-message"
              name="message"
              rows={3}
              maxLength={500}
              required
              disabled={submitting}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder="اكتب تهنئتك*"
              className="w-full rounded-[10px] border border-[#CBD5E1] bg-white px-4 py-3 font-tajawal text-sm leading-relaxed text-[#062853] placeholder:text-[#94A3B8] transition-colors focus:border-[#062853] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#062853]/15 disabled:opacity-60"
            />
          </div>

          {errorMessage ? (
            <p role="alert" className="text-xs font-medium text-[#B91C1C]">
              {errorMessage}
            </p>
          ) : null}

          {justSubmitted ? (
            <p
              role="status"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#166534]"
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>تم إرسال تهنئتك وحفظها للجميع بنجاح.</span>
            </p>
          ) : null}

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#062853] px-7 py-2.5 font-tajawal text-sm sm:text-base font-medium text-white shadow-[0_6px_16px_rgba(6,40,83,0.22)] transition-all duration-150 hover:bg-[#0A3873] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#062853] disabled:opacity-60 whitespace-nowrap"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : null}
              <span>{submitting ? 'جارٍ الإرسال...' : 'إرسال التهنئة'}</span>
            </button>
          </div>
        </form>

        {/* Admin moderation indicator (only visible to authenticated admin) */}
        {canModerate ? (
          <div className="mt-5 flex items-center justify-between rounded-xl border border-[#E5D3B3] bg-[#FAF7F2] px-3.5 py-2 text-[11px] font-medium text-[#062853]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck
                className="h-3.5 w-3.5 text-[#C5A059]"
                aria-hidden="true"
              />
              <span>وضع إشراف المشرف: يمكنك حذف أي تهنئة أدناه</span>
            </span>
          </div>
        ) : null}

        {/* Wishes Feed Articles */}
        <div className="mt-6 space-y-3" data-testid="guestbook-list">
          {wishes.length === 0 ? (
            <p className="rounded-[12px] border border-dashed border-[#E2E8F0] bg-[#FAFAF8] px-4 py-6 text-center text-xs text-[#64748B]">
              كن أول من يترك تهنئة جميلة للعروسين.
            </p>
          ) : (
            wishes.map((wish) => (
              <article
                key={wish.id}
                className="rounded-[12px] border border-[#E2E8F0] bg-[#FAFAF8] px-4 py-3.5 text-right"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-tajawal text-sm sm:text-[15px] font-bold text-[#062853]">
                    {wish.author}
                  </h3>
                  <div className="font-numerals flex shrink-0 items-center gap-1.5 text-[11px] text-[#8B95A5]">
                    <time>{wish.createdAtLabel}</time>
                    {canModerate ? (
                      <button
                        type="button"
                        disabled={deletingId === wish.id}
                        onClick={() => void handleDelete(wish.id)}
                        aria-label={`حذف تهنئة ${wish.author}`}
                        className="flex h-7 w-7 items-center justify-center rounded-full text-[#DC6B6B] transition-colors hover:bg-red-50 hover:text-[#B91C1C] focus-visible:outline-2 focus-visible:outline-[#062853] disabled:opacity-50"
                      >
                        {deletingId === wish.id ? (
                          <Loader2
                            className="h-3.5 w-3.5 animate-spin"
                            aria-hidden="true"
                          />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    ) : null}
                  </div>
                </div>
                <p className="mt-2 font-tajawal text-[13.5px] leading-relaxed text-[#475569]">
                  {wish.message}
                </p>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

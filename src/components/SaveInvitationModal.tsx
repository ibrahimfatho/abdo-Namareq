import { useState } from 'react';
import { Check, Film, ImageDown, Loader2, X } from 'lucide-react';
import type { InvitationConfig } from '../types/invitation';
import { extractEventDateParts, padTwoDigits } from '../utils/invitation';

interface SaveInvitationModalProps {
  open: boolean;
  config: InvitationConfig;
  onClose: () => void;
}

function loadTintedEmblem(
  src: string,
  color: string,
): Promise<HTMLCanvasElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const off = document.createElement('canvas');
      off.width = img.naturalWidth || 84;
      off.height = img.naturalHeight || 225;
      const octx = off.getContext('2d');
      if (!octx) {
        resolve(null);
        return;
      }
      octx.drawImage(img, 0, 0, off.width, off.height);
      octx.globalCompositeOperation = 'source-in';
      octx.fillStyle = color;
      octx.fillRect(0, 0, off.width, off.height);
      resolve(off);
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawCardFrame(
  ctx: CanvasRenderingContext2D,
  config: InvitationConfig,
  progress: number = 1,
  emblemCanvas?: HTMLCanvasElement | null,
) {
  const w = 1080;
  const h = 1920;
  const dateParts = extractEventDateParts(config.eventDateISO);

  // Warm ivory paper background
  ctx.fillStyle = '#F7F4EF';
  ctx.fillRect(0, 0, w, h);

  // Subtle royal navy outer card container
  const pad = 64;
  const cardX = pad;
  const cardY = 120;
  const cardW = w - pad * 2;
  const cardH = h - 240;

  ctx.save();
  ctx.globalAlpha = Math.min(1, progress * 1.4);
  ctx.fillStyle = '#062853';
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 48);
  ctx.fill();

  // Inner champagne gold hairline border
  ctx.strokeStyle = 'rgba(229, 211, 179, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(cardX + 28, cardY + 28, cardW - 56, cardH - 56, 36);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.direction = 'rtl';

  // Eyebrow
  ctx.fillStyle = '#E5D3B3';
  ctx.font = '500 34px Cairo, Tajawal, sans-serif';
  ctx.fillText(config.coverEyebrow, w / 2, cardY + 130);

  // Headline
  const headingOffset = (1 - Math.min(1, progress * 1.3)) * 24;
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 72px Amiri, Georgia, serif';
  ctx.fillText(config.heroHeadline, w / 2, cardY + 245 + headingOffset);

  // Decorative gold line
  ctx.strokeStyle = '#C5A059';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 140, cardY + 300);
  ctx.lineTo(w / 2 + 140, cardY + 300);
  ctx.stroke();

  // Two families
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.font = '400 28px Cairo, Tajawal, sans-serif';
  ctx.fillText(config.familyOneLabel, w * 0.69, cardY + 385);
  ctx.fillText(config.familyTwoLabel, w * 0.31, cardY + 385);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 32px Cairo, Tajawal, sans-serif';
  ctx.fillText(config.familyOneName, w * 0.69, cardY + 435);
  ctx.fillText(config.familyTwoName, w * 0.31, cardY + 435);

  // Center vertical divider
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.beginPath();
  ctx.moveTo(w / 2, cardY + 355);
  ctx.lineTo(w / 2, cardY + 455);
  ctx.stroke();

  // Occasion lead & title
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.font = '400 30px Cairo, Tajawal, sans-serif';
  ctx.fillText(config.subtitle, w / 2, cardY + 570);

  ctx.fillStyle = '#E5D3B3';
  ctx.font = '700 44px Cairo, Tajawal, sans-serif';
  ctx.fillText(config.occasionTitle, w / 2, cardY + 640);

  // Groom & Bride Full Names (Groom first)
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 58px Amiri, Georgia, serif';
  ctx.fillText(config.groomFullName, w / 2, cardY + 780);

  if (emblemCanvas) {
    const emblemH = 74;
    const emblemW = (emblemCanvas.width / emblemCanvas.height) * emblemH;
    ctx.drawImage(
      emblemCanvas,
      w / 2 - emblemW / 2,
      cardY + 818,
      emblemW,
      emblemH,
    );
  } else {
    ctx.fillStyle = 'rgba(229,211,179,0.9)';
    ctx.font = 'italic 68px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('&', w / 2, cardY + 875);
  }

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 58px Amiri, Georgia, serif';
  ctx.fillText(config.brideFullName, w / 2, cardY + 975);

  // Date Box (no time when eventTime is empty)
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.beginPath();
  ctx.roundRect(cardX + 90, cardY + 1070, cardW - 180, 260, 28);
  ctx.fill();

  const dayLine = config.eventTime.trim()
    ? `${dateParts.weekdayArabic} · ${config.eventTime}`
    : `${config.receptionLead} ${dateParts.weekdayArabic}`;

  ctx.fillStyle = '#E5D3B3';
  ctx.font = '600 30px Cairo, Tajawal, sans-serif';
  ctx.fillText(dayLine, w / 2, cardY + 1145);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 62px Cairo, Tajawal, sans-serif';
  ctx.fillText(
    `${padTwoDigits(dateParts.day)} ${dateParts.monthArabic} ${dateParts.year}`,
    w / 2,
    cardY + 1235,
  );

  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  ctx.font = '500 28px Cairo, Tajawal, sans-serif';
  ctx.fillText(config.venueName, w / 2, cardY + 1295);

  // Footer note
  ctx.fillStyle = 'rgba(229,211,179,0.85)';
  ctx.font = '400 28px Cairo, Tajawal, sans-serif';
  ctx.fillText(config.coverFooterNote, w / 2, cardY + cardH - 110);

  ctx.restore();
}

export function SaveInvitationModal({
  open,
  config,
  onClose,
}: SaveInvitationModalProps) {
  const [busyMode, setBusyMode] = useState<'png' | 'video' | null>(null);
  const [doneMode, setDoneMode] = useState<'png' | 'video' | null>(null);

  if (!open) {
    return null;
  }

  const handleDownloadPng = async () => {
    setBusyMode('png');
    try {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1920;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const emblemCanvas = await loadTintedEmblem(
        '/assets/aistudio/image_8872f0c1.png',
        '#E5D3B3',
      );
      drawCardFrame(ctx, config, 1, emblemCanvas);

      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `invitation-${config.groomShortName}-${config.brideShortName}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      setDoneMode('png');
      window.setTimeout(() => setDoneMode(null), 2800);
    } finally {
      setBusyMode(null);
    }
  };

  const handleDownloadVideo = async () => {
    setBusyMode('video');
    try {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
      const canvas = document.createElement('canvas');
      canvas.width = 720;
      canvas.height = 1280;
      const ctx = canvas.getContext('2d');
      if (!ctx || typeof MediaRecorder === 'undefined' || !canvas.captureStream) {
        await handleDownloadPng();
        return;
      }

      const stream = canvas.captureStream(30);
      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm';
      const recorder = new MediaRecorder(stream, { mimeType });
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunks.push(ev.data);
      };

      const stopped = new Promise<void>((resolve) => {
        recorder.onstop = () => resolve();
      });

      recorder.start();
      const totalMs = 3500;
      const startTs = performance.now();

      const emblemCanvas = await loadTintedEmblem(
        '/assets/aistudio/image_8872f0c1.png',
        '#E5D3B3',
      );

      await new Promise<void>((resolve) => {
        const step = (now: number) => {
          const p = Math.min(1, (now - startTs) / totalMs);
          ctx.save();
          ctx.scale(720 / 1080, 1280 / 1920);
          drawCardFrame(ctx, config, p, emblemCanvas);
          ctx.restore();
          if (p < 1) {
            requestAnimationFrame(step);
          } else {
            resolve();
          }
        };
        requestAnimationFrame(step);
      });

      recorder.stop();
      await stopped;

      const blob = new Blob(chunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `invitation-${config.groomShortName}-${config.brideShortName}.webm`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setDoneMode('video');
      window.setTimeout(() => setDoneMode(null), 2800);
    } finally {
      setBusyMode(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="تحميل وحفظ الدعوة"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041936]/55 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-sm overflow-hidden rounded-[26px] bg-white text-right shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#EFECE6] px-5 py-4">
          <h2 className="font-display-arabic text-xl font-bold text-[#062853]">
            حفظ الدعوة ومشاركتها
          </h2>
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
          <p className="text-xs leading-relaxed text-[#5F6C80]">
            يمكنك حفظ بطاقة دعوة {config.groomShortName} و{config.brideShortName}{' '}
            عالية الجودة كصورة للطباعة والمشاركة، أو تنزيلها كفيديو متحرك.
          </p>

          <div className="space-y-3">
            <button
              type="button"
              disabled={busyMode !== null}
              onClick={handleDownloadPng}
              className="flex w-full items-center gap-3.5 rounded-2xl bg-[#062853] px-4 py-3.5 text-right text-white transition-colors hover:bg-[#0A356D] disabled:opacity-60"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#E5D3B3]">
                {busyMode === 'png' ? (
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                ) : doneMode === 'png' ? (
                  <Check className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <ImageDown className="h-5 w-5" aria-hidden="true" />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold">
                  تحميل كصورة (PNG)
                </span>
                <span className="mt-0.5 block text-[11px] text-white/75">
                  بطاقة دعوة عالية الدقة جاهزة للمشاركة
                </span>
              </span>
            </button>

            <button
              type="button"
              disabled={busyMode !== null}
              onClick={handleDownloadVideo}
              className="flex w-full items-center gap-3.5 rounded-2xl border border-[#DFD9CE] bg-[#FAF8F4] px-4 py-3.5 text-right text-[#062853] transition-colors hover:bg-[#F3EFE8] disabled:opacity-60"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#062853]/10 text-[#062853]">
                {busyMode === 'video' ? (
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                ) : doneMode === 'video' ? (
                  <Check className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Film className="h-5 w-5" aria-hidden="true" />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold">
                  تنزيل فيديو للدعوة
                </span>
                <span className="mt-0.5 block text-[11px] text-[#64748B]">
                  فيديو دعوة متحرك جاهز للمشاركة
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

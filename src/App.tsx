import { useEffect, useState, type CSSProperties } from 'react';
import { Lock, ShieldCheck } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { onAuthStateChanged } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  setDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import type { GuestWish, InvitationConfig } from './types/invitation';
import { formatWishTimestamp } from './utils/invitation';
import {
  auth,
  checkIsUserAdmin,
  db,
  handleFirestoreError,
  OperationType,
  sanitizeInvitationForFirestore,
  sanitizeWishForFirestore,
} from './firebase';
import { ArchitecturalBackdrop } from './components/BotanicalDecor';
import { OrnamentalDivider } from './components/OrnamentalDivider';
import { EnvelopeCover } from './components/EnvelopeCover';
import { OpenedEnvelopeHero } from './components/OpenedEnvelopeHero';
import { RoyalInvitationCard } from './components/RoyalInvitationCard';
import { CouplePortraitCard } from './components/CouplePortraitCard';
import { CeremonyCalendarCard } from './components/CeremonyCalendarCard';
import { VenueMapSection } from './components/VenueMapSection';
import { GuestbookSection } from './components/GuestbookSection';
import { BottomActionBar } from './components/BottomActionBar';
import { CustomizeDrawer } from './components/CustomizeDrawer';
import { SaveInvitationModal } from './components/SaveInvitationModal';
import { AdminAuthModal } from './components/AdminAuthModal';
import { useInvitationAudio } from './hooks/useInvitationAudio';

const DEFAULT_COUPLE_PHOTO =
  '/assets/aistudio/file_00000000c20c82089dfee3be492a57a4_b597079d.png';
const DEFAULT_BRIDE_PHOTO =
  '/assets/aistudio/file_00000000908c8208af396925e6092c6b_e6ac0d4a.png';
const DEFAULT_GROOM_PHOTO =
  '/assets/aistudio/file_0000000086f882089fd2b48943bd276b_59e5dce4.png';

/**
 * ============================================================================
 * INVITATION_CONFIG — إعدادات الدعوة الافتراضية الموحّدة
 * بعد النشر، يتم حفظ أي تعديلات يقوم بها المشرف في Firebase Firestore لتظهر
 * لجميع الضيوف تلقائياً من أي جهاز، ولا يمكن لأي زائر تعديلها أو حذف التهاني.
 * ============================================================================
 */
export const INVITATION_CONFIG: InvitationConfig = {
  // العنوان العلوي
  coverEyebrow: 'حفل زفافنا',

  // مسمى المناسبة
  occasionTitle: 'عقد قرآن',

  // عنوان بطاقة الموعد والتقويم
  ceremonyHeading: 'ستقام مراسم عقد القران',
  receptionLead: 'في منزلنا العامر يوم',

  // عبارة افتتاحية اختيارية (تُعرض فقط عند كتابتها)
  openingVerse: '',
  openingVerseRef: '',

  // الأسماء المختصرة والكاملة
  mainNames: 'عبد القادر & نمارق',
  brideShortName: 'نمارق',
  groomShortName: 'عبد القادر',
  brideFullName: 'نمارق عزالدين احمد العوض',
  brideSubtitle: 'الحسناء',
  groomFullName: 'عبد القادر عبد الحفيظ عبد القادر',
  groomSubtitle: 'الأمير',

  // عمودا العائلتين
  familyOneLabel: 'آل',
  familyOneName: 'عبد الحفيظ عبد القادر محمد',
  familyTwoLabel: 'آل',
  familyTwoName: 'عزالدين احمد العوض',

  // نصوص الدعوة
  heroHeadline: 'بحضوركم تكتمل أفراحنا',
  subtitle: 'بأسمى آيات التهاني والسرور نتشرف بدعوتكم لحضور',
  invitationMessage:
    '"هنيئاً لي بمن أصبحت لبيتي أُنساً، ولقلبي رفيقةَ دربٍ ومؤنسةَ روح؛ حبيبةَ أبيها، وقُرّةَ عينِ أمها ، أثيرة السعد ووجه الخير، هنيئاً لي بمن اختارتني عوناً وسنداً، ورفيقاً لدربها، وحباً لا يشيب حتى المشيب"',
  coverFooterNote: 'حضوركم سيكون أعظم هدية نتلقاها في يومنا المميز!',

  // التاريخ والوقت (ISO للعدّاد التنازلي والتقويم الشهري)
  eventDateISO: '2026-12-11T09:00:00',
  eventDurationHours: 3,
  displayDate: 'الجمعة، ١١ ديسمبر ٢٠٢٦',
  eventTime: '',

  // المكان والخريطة
  venueName: 'الجزيرة - قرية الزهراء',
  venueAddress: '',
  mapQuery: '14.5121269,33.074144',
  googleMapsUrl: 'https://maps.app.goo.gl/cAeyUhuodt6Hd7VM6?g_st=ac',

  // رقم واتساب اختياري
  whatsappNumber: '966500000000',

  // صور الدعوة (يمكن للمشرف استبدالها من وضع الإدارة)
  bridePhotoUrl: DEFAULT_BRIDE_PHOTO,
  groomPhotoUrl: DEFAULT_GROOM_PHOTO,
  couplePhotoUrl: DEFAULT_COUPLE_PHOTO,

  // ملاحظات خاصة اختيارية (اتركها [] لإخفائها)
  specialNotes: [],

  // رابط الموسيقى الخلفية (يدعم روابط YouTube أو ملفات MP3 أو اتركه فارغاً للحن المدمج)
  audioUrl: 'https://youtu.be/nW9EHDQKa_w',

  // الهوية البصرية
  theme: {
    background: '#F7F4EF',
    primaryNavy: '#062853',
    primaryText: '#062853',
    champagneGold: '#C5A059',
    softGold: '#E5D3B3',
    hydrangeaBlue: '#6B9BD2',
  },
};

function getUrlParam(name: string): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get(name);
}

function shouldAutoStart(): boolean {
  return getUrlParam('autostart') === '1' || getUrlParam('admin') === '1';
}

export default function App() {
  const [config, setConfig] = useState<InvitationConfig>(INVITATION_CONFIG);
  const [isOpened, setIsOpened] = useState<boolean>(shouldAutoStart);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [saveOpen, setSaveOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState<boolean>(
    () => getUrlParam('admin') === '1',
  );
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [wishes, setWishes] = useState<GuestWish[]>([]);

  const audio = useInvitationAudio(config.audioUrl);

  // Track Firebase Auth & verify Admin privileges strictly
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        setIsAdmin(false);
        setAdminEmail(null);
        setCustomizeOpen(false);
        return;
      }
      void checkIsUserAdmin(user).then((allowed) => {
        setIsAdmin(allowed);
        setAdminEmail(allowed ? (user.email ?? null) : null);
        if (!allowed) {
          setCustomizeOpen(false);
        }
      });
    });
    return () => unsubscribe();
  }, []);

  // Subscribe to shared Firestore invitation settings (/invitation/main)
  useEffect(() => {
    const COUPLE_PHOTO_MIGRATION_MS = 1796051195000;
    const invitationRef = doc(db, 'invitation', 'main');
    const unsubscribe = onSnapshot(
      invitationRef,
      (snapshot) => {
        if (!snapshot.exists()) return;
        const data = snapshot.data() as Partial<InvitationConfig> & {
          updatedAt?: Timestamp | null;
        };
        const updatedAtMs =
          data.updatedAt && typeof data.updatedAt.toMillis === 'function'
            ? data.updatedAt.toMillis()
            : 0;
        const mergedCouplePhoto =
          updatedAtMs > COUPLE_PHOTO_MIGRATION_MS && data.couplePhotoUrl?.trim()
            ? data.couplePhotoUrl
            : DEFAULT_COUPLE_PHOTO;
        setConfig((prev) => ({
          ...INVITATION_CONFIG,
          ...prev,
          ...data,
          couplePhotoUrl: mergedCouplePhoto,
          theme: INVITATION_CONFIG.theme,
        }));
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'invitation/main');
      },
    );
    return () => unsubscribe();
  }, []);

  // Subscribe to shared public Firestore guestbook wishes (/wishes where isPublic == true)
  useEffect(() => {
    const wishesQuery = query(
      collection(db, 'wishes'),
      where('isPublic', '==', true),
      limit(100),
    );
    const unsubscribe = onSnapshot(
      wishesQuery,
      (snapshot) => {
        const rows = snapshot.docs.map((docSnap) => {
          const d = docSnap.data() as {
            author?: string;
            message?: string;
            createdAtLabel?: string;
            createdAt?: Timestamp | null;
          };
          const sortMs =
            d.createdAt && typeof d.createdAt.toMillis === 'function'
              ? d.createdAt.toMillis()
              : Date.now();
          return {
            id: docSnap.id,
            author: d.author ?? '',
            message: d.message ?? '',
            createdAtLabel: d.createdAtLabel ?? '',
            sortMs,
          };
        });
        rows.sort((a, b) => b.sortMs - a.sortMs);
        setWishes(
          rows.map(({ id, author, message, createdAtLabel }) => ({
            id,
            author,
            message,
            createdAtLabel,
          })),
        );
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'wishes');
      },
    );
    return () => unsubscribe();
  }, []);

  const themeVars = {
    '--inv-bg': config.theme.background,
    '--inv-navy': config.theme.primaryNavy,
    '--inv-text': config.theme.primaryText,
    '--inv-gold': config.theme.champagneGold,
    '--inv-gold-soft': config.theme.softGold,
    '--inv-hydrangea': config.theme.hydrangeaBlue,
  } as CSSProperties;

  const handleOpenInvitation = () => {
    audio.play();
    setIsOpened(true);
  };

  // Public guests can submit congratulatory wishes (immutable once created)
  const handleAddWish = async (author: string, message: string) => {
    const randomPart = Math.random().toString(36).slice(2, 8);
    const wishId = `wish_${Date.now()}_${randomPart}`;
    const path = `wishes/${wishId}`;
    try {
      const payload = sanitizeWishForFirestore(
        author,
        message,
        formatWishTimestamp(new Date()),
      );
      await setDoc(doc(db, 'wishes', wishId), payload);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  // Strictly Admin-only: delete any inappropriate wish from Firestore
  const handleDeleteWish = async (id: string) => {
    if (!isAdmin) return;
    const path = `wishes/${id}`;
    try {
      await deleteDoc(doc(db, 'wishes', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  // Strictly Admin-only: save invitation edits to shared Firestore doc
  const handleSaveConfig = async (updated: InvitationConfig) => {
    if (!isAdmin) return;
    const path = 'invitation/main';
    try {
      const payload = sanitizeInvitationForFirestore(updated);
      await setDoc(doc(db, 'invitation', 'main'), payload);
      setConfig(updated);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  // Strictly Admin-only: restore default invitation data in Firestore
  const handleResetConfig = async () => {
    if (!isAdmin) return;
    const path = 'invitation/main';
    try {
      const payload = sanitizeInvitationForFirestore(INVITATION_CONFIG);
      await setDoc(doc(db, 'invitation', 'main'), payload);
      setConfig(INVITATION_CONFIG);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir="rtl"
        style={themeVars}
        className="luxury-paper-backdrop relative min-h-dvh w-full text-[#062853] md:py-8 md:px-4"
      >
        <ArchitecturalBackdrop />

        <main className="relative z-10 mx-auto w-full max-w-md overflow-x-clip bg-[#F7F4EF]/75 md:rounded-[30px] md:border md:border-[#E7E1D6] md:shadow-[0_28px_90px_-32px_rgba(6,40,83,0.2)]">
          <AnimatePresence mode="wait">
            {!isOpened ? (
              <EnvelopeCover config={config} onOpen={handleOpenInvitation} />
            ) : (
              <motion.article
                key="opened-invitation"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="relative pb-24"
              >
                {/* 1. Open Royal Navy Envelope Hero + Peeking Portraits + Stacked Names */}
                <OpenedEnvelopeHero config={config} />

                {/* 2. Deep Navy Family & Invitation Card */}
                <RoyalInvitationCard config={config} />

                {/* 3. Crisp White-Framed Editorial Couple Portrait Card */}
                <CouplePortraitCard config={config} />

                {/* 4. Deep Navy Ceremony, Countdown & Monthly Heart Calendar Card */}
                <CeremonyCalendarCard config={config} />

                {/* 5. Venue Address & Live Embedded Google Map Card */}
                <VenueMapSection config={config} />

                {/* 6. Shared Firestore Guestbook (delete icons strictly Admin-only) */}
                <GuestbookSection
                  wishes={wishes}
                  canModerate={isAdmin}
                  onAddWish={handleAddWish}
                  onDeleteWish={handleDeleteWish}
                />

                {/* Closing Line, Ornamental Gold Divider & Discreet Admin Lock */}
                <footer className="px-6 pt-8 pb-6 text-center">
                  <p className="text-xs leading-relaxed text-[#64748B]">
                    {config.coverFooterNote}
                  </p>
                  <OrnamentalDivider variant="diamond" className="mt-4 w-48" />

                  <div className="mt-6 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setAdminModalOpen(true)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium text-[#94A3B8] transition-colors hover:text-[#062853] focus-visible:outline-2 focus-visible:outline-[#C5A059]"
                    >
                      {isAdmin ? (
                        <>
                          <ShieldCheck
                            className="h-3.5 w-3.5 text-[#C5A059]"
                            aria-hidden="true"
                          />
                          <span>وضع المشرف مفعّل · إدارة الجلسة</span>
                        </>
                      ) : (
                        <>
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          <span>إدارة الدعوة</span>
                        </>
                      )}
                    </button>
                  </div>
                </footer>
              </motion.article>
            )}
          </AnimatePresence>
        </main>

        {/* Hidden persistent YouTube / audio player host (preloaded in-viewport for mobile browser playback) */}
        <div
          ref={audio.ytContainerRef}
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 left-0 -z-10 h-[200px] w-[200px] overflow-hidden opacity-0"
        />

        {/* Floating Bottom Controls (Edit button hidden from guests; shown strictly to verified Admin) */}
        {isOpened ? (
          <BottomActionBar
            isAdmin={isAdmin}
            isPlaying={audio.isPlaying}
            onToggleMusic={audio.toggle}
            onOpenSave={() => setSaveOpen(true)}
            onOpenCustomize={() => {
              if (isAdmin) setCustomizeOpen(true);
            }}
            onOpenAdminPanel={() => setAdminModalOpen(true)}
          />
        ) : null}

        {/* Save Invitation Modal (PNG + Video) */}
        <SaveInvitationModal
          open={saveOpen}
          config={config}
          onClose={() => setSaveOpen(false)}
        />

        {/* Owner-Only Admin Sign-In / Sign-Out Modal */}
        <AdminAuthModal
          open={adminModalOpen}
          isAdmin={isAdmin}
          userEmail={adminEmail}
          onClose={() => setAdminModalOpen(false)}
          onAdminVerified={() => setIsAdmin(true)}
          onAdminSignedOut={() => {
            setIsAdmin(false);
            setAdminEmail(null);
            setCustomizeOpen(false);
          }}
        />

        {/* 3-Tab Live Customization Modal (strictly mounted only for verified Admin) */}
        {isAdmin ? (
          <CustomizeDrawer
            key={customizeOpen ? 'open' : 'closed'}
            open={customizeOpen}
            config={config}
            onClose={() => setCustomizeOpen(false)}
            onSave={handleSaveConfig}
            onReset={handleResetConfig}
          />
        ) : null}
      </div>
    </MotionConfig>
  );
}

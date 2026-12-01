import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, type User } from 'firebase/auth';
import {
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  serverTimestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import type { InvitationConfig } from './types/invitation';

export const OWNER_ADMIN_EMAIL = 'ibrahimfatho@gmail.com';
export const ADMIN_EMAILS = [
  'ibrahimfatho@gmail.com',
  'bdalqadrbdalhfyzmhmd@gmail.com',
] as const;

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export async function checkIsUserAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) {
    return false;
  }
  const normalizedEmail = user.email?.trim().toLowerCase() ?? '';
  if ((ADMIN_EMAILS as readonly string[]).includes(normalizedEmail)) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

function clampString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

/**
 * Strictly shapes and clamps outgoing InvitationConfig fields to match
 * firebase-blueprint.json & firestore.rules maxLength and key allowlists.
 */
export function sanitizeInvitationForFirestore(config: InvitationConfig) {
  const notes = Array.isArray(config.specialNotes)
    ? config.specialNotes
        .map((item) => clampString(item, 200))
        .filter(Boolean)
        .slice(0, 10)
    : [];

  const duration = Math.min(
    24,
    Math.max(1, Math.round(Number(config.eventDurationHours) || 3)),
  );

  return {
    coverEyebrow: clampString(config.coverEyebrow, 60) || 'حفل زفافنا',
    occasionTitle: clampString(config.occasionTitle, 80) || 'عقد قرآن',
    ceremonyHeading:
      clampString(config.ceremonyHeading, 100) || 'ستقام مراسم عقد القران',
    receptionLead: clampString(config.receptionLead, 100),
    openingVerse: clampString(config.openingVerse, 240),
    openingVerseRef: clampString(config.openingVerseRef, 80),
    mainNames: clampString(config.mainNames, 120) || 'عبد القادر و نمارق',
    brideShortName: clampString(config.brideShortName, 60) || 'نمارق',
    groomShortName: clampString(config.groomShortName, 60) || 'عبد القادر',
    brideFullName: clampString(config.brideFullName, 120) || 'نمارق عزالدين احمد العوض',
    brideSubtitle: clampString(config.brideSubtitle, 60),
    groomFullName: clampString(config.groomFullName, 120) || 'عبد القادر عبد الحفيظ عبد القادر',
    groomSubtitle: clampString(config.groomSubtitle, 60),
    familyOneLabel: clampString(config.familyOneLabel, 60),
    familyOneName: clampString(config.familyOneName, 120),
    familyTwoLabel: clampString(config.familyTwoLabel, 60),
    familyTwoName: clampString(config.familyTwoName, 120),
    heroHeadline:
      clampString(config.heroHeadline, 120) || 'بحضوركم تكتمل أفراحنا',
    subtitle: clampString(config.subtitle, 200),
    invitationMessage: clampString(config.invitationMessage, 800),
    coverFooterNote: clampString(config.coverFooterNote, 200),
    eventDateISO:
      clampString(config.eventDateISO, 40) || '2026-12-11T09:00:00',
    eventDurationHours: duration,
    displayDate: clampString(config.displayDate, 120),
    eventTime: clampString(config.eventTime, 30),
    venueName: clampString(config.venueName, 200),
    venueAddress: clampString(config.venueAddress, 200),
    mapQuery: clampString(config.mapQuery, 300),
    googleMapsUrl: clampString(config.googleMapsUrl, 500),
    bridePhotoUrl: clampString(config.bridePhotoUrl, 220000),
    groomPhotoUrl: clampString(config.groomPhotoUrl, 220000),
    couplePhotoUrl: clampString(config.couplePhotoUrl, 260000),
    specialNotes: notes,
    audioUrl: clampString(config.audioUrl, 260000),
    updatedAt: serverTimestamp(),
  };
}

export function sanitizeWishForFirestore(
  author: string,
  message: string,
  createdAtLabel: string,
) {
  return {
    author: clampString(author, 80),
    message: clampString(message, 500),
    createdAtLabel: clampString(createdAtLabel, 60),
    isPublic: true,
    createdAt: serverTimestamp(),
  };
}

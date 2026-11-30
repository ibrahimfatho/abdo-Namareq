# Security Specification — Wedding Digital Invitation Firestore Rules

## 1. Data Invariants
1. **Singleton Invitation Settings (`/invitation/main`)**:
   - Only document ID `main` is readable (`get`) publicly; `list` and `delete` are unconditionally denied.
   - Only a verified Admin (`ibrahimfatho@gmail.com` with `email_verified == true`, or a UID present in `/admins/{uid}`) may `create` or `update` `/invitation/main`.
   - Every write must pass `isValidInvitation(incoming())` with strict key allowlists (`hasAll`/`hasOnly`), bounded string lengths, bounded `specialNotes` array (`<= 10`), and server-verified `updatedAt == request.time`.
2. **Guestbook Wishes (`/wishes/{wishId}`)**:
   - Public guests may `get`/`list` wishes ONLY where `resource.data.isPublic == true`.
   - Public guests may `create` a wish ONLY with a valid alphanumeric document ID (`isValidId(wishId)`), strict schema (`hasAll` & `hasOnly`), `isPublic == true`, bounded `author` (2..80 chars) and `message` (2..500 chars), and server timestamp `createdAt == request.time`.
   - Wishes are **immutable** (`allow update: if false;`) — nobody can tamper with another guest's message.
   - Only a verified **Admin** may `delete` a wish (`allow delete: if isAdmin() && isValidId(wishId);`) — regular visitors can never delete someone else's comment.
3. **Admin Directory (`/admins/{adminUid}`)**:
   - Strictly read-only (`get` only for own UID or verified owner admin); all `list`, `create`, `update`, `delete` operations are denied from client SDKs to prevent self-assigned privilege escalation.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Wish Delete**: Guest calls `DELETE /wishes/wish-1` -> DENIED (`!isAdmin()`).
2. **Non-Admin Signed-In Wish Delete**: Signed-in user `guest@example.com` calls `DELETE /wishes/wish-1` -> DENIED (`!isAdmin()`).
3. **Unverified Admin Email Spoof**: Signed-in user with `email: "ibrahimfatho@gmail.com"` and `email_verified: false` calls `DELETE /wishes/wish-1` -> DENIED (`email_verified != true`).
4. **Wish Tampering (Update)**: Any user (even admin) calls `UPDATE /wishes/wish-1` with `{ "message": "hacked" }` -> DENIED (`allow update: if false`).
5. **Shadow Field Injection on Wish Create**: Guest calls `CREATE /wishes/wish-2` with `{ "author": "Ali", "message": "Congrats", "createdAtLabel": "2026/11/30", "isPublic": true, "createdAt": "<serverTime>", "isAdmin": true }` -> DENIED (`hasOnly` rejects ghost key `isAdmin`).
6. **Client Timestamp Forgery on Wish Create**: Guest calls `CREATE /wishes/wish-3` with a backdated client timestamp `createdAt: "2020-01-01T00:00:00Z"` -> DENIED (`incoming().createdAt != request.time`).
7. **Oversized Denial-of-Wallet Wish**: Guest calls `CREATE /wishes/wish-4` with `message` of 10,000 chars -> DENIED (`message.size() <= 500`).
8. **ID Poisoning on Wish Create**: Guest calls `CREATE /wishes/../../evil$id` -> DENIED (`!isValidId(wishId)`).
9. **Hidden / Private Wish Injection**: Guest calls `CREATE /wishes/wish-5` with `isPublic: false` -> DENIED (`incoming().isPublic == true`).
10. **Non-Admin Invitation Edit**: Guest or non-admin calls `UPDATE /invitation/main` with `{ "brideShortName": "Fake" }` -> DENIED (`!isAdmin()`).
11. **Shadow Field on Invitation Edit**: Admin calls `UPDATE /invitation/main` with extra ghost field `{ "hackedFlag": true }` -> DENIED (`hasOnly` inside `isValidInvitation`).
12. **Self-Assigned Admin Escalation**: Non-admin user calls `CREATE /admins/<theirUid>` with `{ "role": "admin", "email": "hacker@example.com" }` -> DENIED (`allow create: if false`).

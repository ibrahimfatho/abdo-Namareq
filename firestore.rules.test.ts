import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rulesText = fs.readFileSync(
  path.resolve(process.cwd(), 'firestore.rules'),
  'utf8',
);

const blueprint = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'firebase-blueprint.json'), 'utf8'),
) as {
  entities: Record<
    string,
    { properties: Record<string, { maxLength?: number; minLength?: number }> }
  >;
  firestore: Record<string, unknown>;
};

test('Dirty Dozen #1, #2, #3: only verified admin can delete wishes (no unauthenticated, non-admin, or spoofed unverified email)', () => {
  assert.ok(
    rulesText.includes(
      'allow delete: if isVerifiedUser() && isValidId(wishId) && isAdmin();',
    ),
    'Wish deletion must be strictly restricted to verified admin',
  );
  assert.ok(
    rulesText.includes("request.auth.token.email == 'ibrahimfatho@gmail.com'"),
    'Primary owner admin email must be explicitly checked',
  );
  assert.ok(
    rulesText.includes("request.auth.token.email == 'bdalqadrbdalhfyzmhmd@gmail.com'"),
    'Secondary authorized admin email must be explicitly checked',
  );
  assert.ok(
    rulesText.includes('request.auth.token.email_verified == true'),
    'Email verification must be enforced against email spoofing attacks',
  );
});

test('Dirty Dozen #4: wishes cannot be updated/tampered by anyone', () => {
  assert.ok(
    rulesText.includes('allow update: if false;'),
    'Wishes must be immutable after creation',
  );
});

test('Dirty Dozen #5, #6, #7, #8, #9: wish creation enforces strict keys, sizes, valid IDs, server timestamp, and isPublic == true', () => {
  assert.ok(
    rulesText.includes(
      "data.keys().hasOnly(['author', 'message', 'createdAtLabel', 'isPublic', 'createdAt'])",
    ),
    'Shadow fields must be rejected on wish creation',
  );
  assert.ok(
    rulesText.includes('isBoundedString(data.author, 2, 80)'),
    'Author length bounds must match firebase-blueprint.json',
  );
  assert.ok(
    rulesText.includes('isBoundedString(data.message, 2, 500)'),
    'Message length bounds must match firebase-blueprint.json',
  );
  assert.ok(
    rulesText.includes('incoming().createdAt == request.time'),
    'Client timestamp forgery must be blocked via request.time',
  );
  assert.ok(
    rulesText.includes('data.isPublic is bool &&\n        data.isPublic == true'),
    'Private wish injection must be blocked',
  );
  assert.equal(blueprint.entities.GuestWish.properties.author.maxLength, 80);
  assert.equal(blueprint.entities.GuestWish.properties.message.maxLength, 500);
});

test('Dirty Dozen #10, #11: invitation settings updates require verified admin, validation helper, and strict affectedKeys hasOnly', () => {
  assert.ok(
    rulesText.includes('isValidInvitation(incoming())'),
    'Invitation settings must validate via standalone blueprint helper on create & update',
  );
  assert.ok(
    rulesText.includes('incoming().diff(existing()).affectedKeys().hasOnly('),
    'Settings updates must explicitly allowlist affectedKeys',
  );
  assert.ok(
    rulesText.includes('incoming().updatedAt == request.time'),
    'Settings updatedAt must equal server request.time',
  );
});

test('Dirty Dozen #12 & Global Safety Net: /admins blocks self-escalation and catch-all defaults to deny', () => {
  assert.ok(
    rulesText.includes(
      'match /{document=**} {\n      allow read, write: if false;\n    }',
    ),
    'Global catch-all default deny must exist at top of rules',
  );
  assert.ok(
    rulesText.includes('match /admins/{adminUid}') &&
      rulesText.includes('allow create, update, delete: if false;'),
    'Self-assigned admin escalation in /admins must be denied',
  );
  assert.ok(
    rulesText.includes('allow list: if resource.data.isPublic == true;'),
    'List queries on wishes must enforce resource.data without get()/exists() DB reads',
  );
});

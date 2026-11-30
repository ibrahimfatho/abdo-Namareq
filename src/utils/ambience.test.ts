import test from 'node:test';
import assert from 'node:assert/strict';
import { getGoldenAmbienceParticles } from './ambience';

test('card ambience provides balanced petals, motes, and sparkles with unique IDs', () => {
  const particles = getGoldenAmbienceParticles('card');
  assert.ok(particles.length >= 12);

  const ids = new Set(particles.map((p) => p.id));
  assert.equal(ids.size, particles.length);

  const kinds = new Set(particles.map((p) => p.kind));
  assert.equal(kinds.has('petal'), true);
  assert.equal(kinds.has('mote'), true);
  assert.equal(kinds.has('sparkle'), true);

  for (const p of particles) {
    assert.match(p.leftClass, /^left-\[\d+%\]$/);
    assert.match(p.fallClass, /ambience-fall-/);
    assert.match(p.fallClass, /ambience-phase-/);
  }
});

test('hero ambience provides airy golden petals, motes, and sparkles with unique IDs', () => {
  const particles = getGoldenAmbienceParticles('hero');
  assert.ok(particles.length >= 8);

  const ids = new Set(particles.map((p) => p.id));
  assert.equal(ids.size, particles.length);

  const kinds = new Set(particles.map((p) => p.kind));
  assert.equal(kinds.has('petal'), true);
  assert.equal(kinds.has('mote'), true);
  assert.equal(kinds.has('sparkle'), true);
});

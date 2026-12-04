import assert from 'node:assert/strict';
import test from 'node:test';
import { bankConnectionHeadline } from './accountStatus.ts';
import { includeInScheduledSync, syncStartCursor } from './syncPlan.ts';

test('automatic sync continues from the saved cursor', () => {
  assert.equal(syncStartCursor('cursor-1', false), 'cursor-1');
  assert.equal(syncStartCursor('cursor-1'), 'cursor-1');
  assert.equal(syncStartCursor(null), undefined);
  assert.equal(syncStartCursor(''), undefined);
});

test('an explicit backfill replays history instead of the cursor', () => {
  assert.equal(syncStartCursor('cursor-1', true), undefined);
});

test('the schedule includes every open connection that still has an account', () => {
  assert.equal(includeInScheduledSync({ access_token_encrypted: 'sealed' }, true), true);
  assert.equal(includeInScheduledSync({ access_token_encrypted: 'sealed' }, false), false);
  assert.equal(includeInScheduledSync({ disconnected_at: '2026-12-01T00:00:00Z', access_token_encrypted: 'sealed' }, true), false);
  assert.equal(includeInScheduledSync({ access_token_encrypted: 'revoked' }, true), false);
});

test('bank settings show automatic sync, connection, and the last success', () => {
  assert.equal(bankConnectionHeadline({ syncing: false, automatic: true, lastSyncedLabel: '12/3/2026, 9:41 PM', reconnectCode: null, needsAttention: false }), 'Automatic · Connected · Last synced 12/3/2026, 9:41 PM');
  assert.equal(bankConnectionHeadline({ syncing: false, automatic: false, lastSyncedLabel: null, reconnectCode: null, needsAttention: false }), 'Manual only · Connected · Not synced yet');
  assert.equal(bankConnectionHeadline({ syncing: true, automatic: true, lastSyncedLabel: '12/3/2026, 9:41 PM', reconnectCode: null, needsAttention: false }), 'Syncing…');
  assert.equal(bankConnectionHeadline({ syncing: false, automatic: true, lastSyncedLabel: '12/3/2026, 9:41 PM', reconnectCode: 'ITEM_LOGIN_REQUIRED', needsAttention: true }), 'Automatic · Reconnect required · ITEM_LOGIN_REQUIRED');
  assert.equal(bankConnectionHeadline({ syncing: false, automatic: true, lastSyncedLabel: '12/3/2026, 9:41 PM', reconnectCode: null, needsAttention: true }), 'Automatic · Needs attention · Last synced 12/3/2026, 9:41 PM');
});

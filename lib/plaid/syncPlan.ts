export type SyncTrigger = 'webhook' | 'schedule' | 'manual' | 'link';

/** Incremental sync keeps the stored cursor. A full replay is only for an explicit backfill. */
export function syncStartCursor(stored: string | null | undefined, resync?: boolean) {
  if (resync) return undefined;
  return stored || undefined;
}

/** Disconnected and revoked connections are closed. A login error still gets a logged attempt. */
export function includeInScheduledSync(item: { disconnected_at?: string | null; access_token_encrypted?: string | null }, hasActiveAccount: boolean) {
  if (item.disconnected_at) return false;
  if (item.access_token_encrypted === 'revoked') return false;
  return hasActiveAccount;
}

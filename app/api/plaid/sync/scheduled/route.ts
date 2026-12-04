import { adminDb, errorMessage } from '@/lib/plaid/server';
import { syncPlaidItem } from '@/lib/plaid/sync';
import { includeInScheduledSync } from '@/lib/plaid/syncPlan';

export const runtime = 'nodejs';
export const maxDuration = 60;
export const dynamic = 'force-dynamic';

/** Vercel sends CRON_SECRET as a bearer token. A missing or wrong secret never starts a sync. */
function authorized(request: Request) {
  const secret = process.env.CRON_SECRET;
  return Boolean(secret) && request.headers.get('authorization') === `Bearer ${secret}`;
}

async function run(request: Request) {
  if (!authorized(request)) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const db = adminDb();
    const { data: items, error } = await db.from('plaid_items').select('*').is('disconnected_at', null);
    if (error) throw error;
    const ids = (items || []).map(item => item.id);
    const { data: accounts, error: accountError } = ids.length
      ? await db.from('plaid_accounts').select('item_id').is('archived_at', null).in('item_id', ids)
      : { data: [], error: null };
    if (accountError) throw accountError;
    const active = new Set((accounts || []).map(row => row.item_id));
    const results = [];
    for (const item of items || []) {
      if (!includeInScheduledSync(item, active.has(item.id))) continue;
      try {
        const result = await syncPlaidItem(db, item, { trigger: 'schedule' });
        const skipped = 'reconnectRequired' in result && result.reconnectRequired ? 'reconnect' : null;
        results.push({ itemId: item.id, ok: true, skipped, added: result.added, created: result.created });
      } catch (failure) {
        results.push({ itemId: item.id, ok: false, error: errorMessage(failure) });
      }
    }
    const failed = results.some(result => !result.ok);
    return Response.json({ ok: !failed, results }, { status: failed ? 500 : 200 });
  } catch (error) {
    console.error('[plaid schedule]', errorMessage(error));
    return Response.json({ error: errorMessage(error) }, { status: 500 });
  }
}

export const GET = run;
export const POST = run;

export type RentSuggestionRow = {
  id: string;
  status?: string | null;
  source?: string | null;
  category?: string | null;
  import_key?: string | null;
};

export function isPendingRentSuggestion(row: {
  status?: string | null;
  source?: string | null;
  category?: string | null;
  import_key?: string | null;
}) {
  return row.source === 'recurring'
    && row.category === 'Rent'
    && (row.status === 'pending' || row.status === 'declined')
    && String(row.import_key || '').startsWith('recurring-rent:');
}

export async function archivePendingRentSuggestions(rows: RentSuggestionRow[]) {
  const ids = rows.filter(isPendingRentSuggestion).map(row => row.id);
  if (!ids.length) return [];
  const { supabase } = await import('./supabase');
  const { invalidateSupabaseCache } = await import('./supabaseData');
  const result = await supabase.from('transactions').update({
    archived_at: new Date().toISOString(),
    notes: 'Pending monthly rent suggestion removed',
  }).in('id', ids).eq('source', 'recurring').in('status', ['pending', 'declined']);
  if (result.error) throw result.error;
  invalidateSupabaseCache();
  return ids;
}

export function dropPendingRentSuggestions<T extends RentSuggestionRow>(rows: T[]) {
  const suggestions = rows.filter(isPendingRentSuggestion);
  if (!suggestions.length) return rows;
  void archivePendingRentSuggestions(suggestions).catch(() => {
    // The rows are already hidden for this view. The next load tries again.
  });
  const hidden = new Set(suggestions.map(row => row.id));
  return rows.filter(row => !hidden.has(row.id));
}

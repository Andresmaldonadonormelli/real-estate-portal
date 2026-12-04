import { invalidateSupabaseCache } from './supabaseData';
import { supabase } from './supabase';
import {
  patchesForUncategorized,
  rulesForExistingTransactions,
  sameRuleTarget,
  type CategoryPatch,
  type RuleDraft,
  type TransactionRule,
  type UncategorizedRow,
} from './transactionRules';

const RULE_FIELDS = 'id,user_id,enabled,match_text,match_direction,match_account_mask,match_property_id,assign_category,assign_property_id,created_from_transaction_id,archived_at';

async function loadRules(userId: string) {
  const result = await supabase.from('transaction_rules').select(RULE_FIELDS).eq('user_id', userId).eq('enabled', true).is('archived_at', null);
  if (result.error) {
    if (/transaction_rules|schema cache|does not exist/i.test(result.error.message)) return [] as TransactionRule[];
    throw result.error;
  }
  return (result.data || []) as TransactionRule[];
}

export async function rememberCategoryRule(userId: string, draft: RuleDraft, transactionId: string) {
  const rules = await loadRules(userId);
  const related = rules.filter(rule => sameRuleTarget(rule, draft));
  if (!related.some(rule => rule.assign_category === draft.assign_category)) {
    if (related.length) {
      const updated = await supabase.from('transaction_rules').update({
        assign_category: draft.assign_category,
        updated_at: new Date().toISOString(),
      }).in('id', related.map(rule => rule.id));
      if (updated.error) throw updated.error;
      related.forEach(rule => { rule.assign_category = draft.assign_category; });
    } else {
      const inserted = await supabase.from('transaction_rules').insert({
        user_id: userId,
        enabled: true,
        match_text: draft.match_text,
        match_direction: draft.match_direction,
        match_account_mask: draft.match_account_mask,
        match_property_id: draft.match_property_id,
        assign_category: draft.assign_category,
        assign_property_id: draft.assign_property_id,
        created_from_transaction_id: transactionId,
      }).select(RULE_FIELDS).single();
      if (inserted.error) throw inserted.error;
      rules.push(inserted.data as TransactionRule);
    }
  }
  return applyRememberedRules(userId, rules);
}

const TRANSACTION_MATCH_FIELDS = 'id,category,type,amount,payee_source,description,property_id,source_account_mask';

export async function applyRememberedRules(userId: string, rules?: TransactionRule[], knownRows: UncategorizedRow[] = []) {
  const loaded = rules || await loadRules(userId);
  const recent = await supabase.from('transactions').select(TRANSACTION_MATCH_FIELDS).eq('user_id', userId).is('archived_at', null).order('transaction_date', { ascending: false }).limit(1000);
  const byId = new Map<string, UncategorizedRow>();
  for (const row of [...knownRows, ...((recent.data || []) as UncategorizedRow[])]) {
    if (row?.id) byId.set(row.id, row);
  }
  const all = [...byId.values()];
  const combined = rulesForExistingTransactions(loaded, all);
  if (!combined.length) return [] as CategoryPatch[];
  if (recent.error && !knownRows.length) throw recent.error;
  const patches = patchesForUncategorized(all, combined);
  const groups = new Map<string, CategoryPatch[]>();
  for (const patch of patches) {
    const key = `${patch.fromCategory}\0${patch.category}\0${patch.type}\0${patch.needs_review}`;
    groups.set(key, [...(groups.get(key) || []), patch]);
  }
  for (const group of groups.values()) {
    const sample = group[0];
    for (let index = 0; index < group.length; index += 100) {
      const chunk = group.slice(index, index + 100);
      const saved = await supabase.from('transactions').update({
        category: sample.category,
        type: sample.type,
        needs_review: sample.needs_review,
      }).in('id', chunk.map(patch => patch.id)).eq('category', sample.fromCategory);
      if (saved.error) throw saved.error;
    }
  }
  if (patches.length) invalidateSupabaseCache();
  return patches;
}

export function applyCategoryPatches<T extends { id: string; category: string; type: string; needs_review?: boolean | null }>(rows: T[], patches: CategoryPatch[]) {
  if (!patches.length) return rows;
  const byId = new Map(patches.map(patch => [patch.id, patch]));
  return rows.map(row => {
    const patch = byId.get(row.id);
    return patch ? { ...row, category: patch.category, type: patch.type, needs_review: patch.needs_review } : row;
  });
}

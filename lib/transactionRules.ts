import { categoryNeedsReview, isUncategorized, transactionTypeForCategory, type LedgerFlow } from './accounting.ts';
import { transactionDisplayName } from './transactionLabels.ts';

export type RuleDirection = 'incoming' | 'outgoing';

export type TransactionRule = {
  id: string;
  user_id: string;
  enabled: boolean;
  match_text: string;
  match_direction: RuleDirection;
  match_account_mask: string | null;
  match_property_id: string | null;
  assign_category: string;
  assign_property_id: string | null;
  created_from_transaction_id?: string | null;
  created_at?: string;
  updated_at?: string;
  archived_at?: string | null;
};

export type MatchCandidate = {
  payee_source?: string | null;
  description?: string | null;
  amount: number;
  property_id?: string | null;
  source_account_mask?: string | null;
};

export type RuleDraft = {
  match_text: string;
  match_direction: RuleDirection;
  match_account_mask: string | null;
  match_property_id: string | null;
  assign_category: string;
  assign_property_id: string | null;
};

export type RuleApplication =
  | { status: 'none' }
  | { status: 'match'; rule: TransactionRule; category: string; type: LedgerFlow; needs_review: boolean; property_id: string | null }
  | { status: 'conflict'; rules: TransactionRule[] };

const NOISE = /\b(?:ppd|ach|pos|web|id|trace|chk|checkcard|debit|autopay|auto-pay|auto pay|withdrawal|orig co|visa|mastercard|sq \*|tst\*|paypal)\b[:#\s-]*/gi;

export function normalizeAccountMask(mask?: string | null) {
  const digits = String(mask || '').replace(/\D/g, '');
  return digits || null;
}

export function directionFromAmount(amount: number): RuleDirection {
  return Number(amount) >= 0 ? 'incoming' : 'outgoing';
}

export function normalizeMatchText(value?: string | null) {
  return String(value || '')
    .toLowerCase()
    .replace(NOISE, ' ')
    .replace(/[^a-z0-9&.' -]+/g, ' ')
    .replace(/\b\d{2,}\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const FILLER = /\b(?:payment|payments|purchase|purchases|pymt|pmt|bill|online|com|www)\b/g;

/** The vendor name a person would recognize, without bank reference noise. */
export function vendorKey(candidate: Pick<MatchCandidate, 'payee_source' | 'description'>) {
  const display = canonicalVendor(transactionDisplayName(candidate));
  if (display.length >= 2) return display;
  return canonicalVendor(`${candidate.payee_source || ''} ${candidate.description || ''}`);
}

export function canonicalVendor(value?: string | null) {
  return normalizeMatchText(value).replace(/^the /, '').replace(FILLER, ' ').replace(/\s+/g, ' ').trim();
}

export function vendorsMatch(ruleText: string, candidate: Pick<MatchCandidate, 'payee_source' | 'description'>) {
  const ruleKey = canonicalVendor(ruleText);
  const candidateKey = vendorKey(candidate);
  if (!ruleKey || !candidateKey) return false;
  if (ruleKey === candidateKey) return true;
  const [shorter, longer] = ruleKey.length <= candidateKey.length ? [ruleKey, candidateKey] : [candidateKey, ruleKey];
  if (shorter.length < 4) return false;
  return ` ${longer} `.includes(` ${shorter} `);
}

/** Prefer a readable payee; otherwise a cleaned bank description fragment. */
export function extractMatchText(candidate: Pick<MatchCandidate, 'payee_source' | 'description'>) {
  const key = vendorKey(candidate);
  if (key.length >= 2) return key;
  const payee = normalizeMatchText(candidate.payee_source);
  if (payee && payee.length >= 2 && !looksLikeNoise(payee)) return payee;
  const description = normalizeMatchText(candidate.description);
  if (description && description.length >= 2) return description;
  return payee || description || '';
}

export function canCreateRuleFrom(candidate: MatchCandidate & { category?: string | null }) {
  const text = extractMatchText(candidate);
  if (!text || text.length < 2) return false;
  const category = String(candidate.category || '').trim();
  if (!category || /needs review|uncategor/i.test(category)) return false;
  return true;
}

export function buildRuleDraftFromTransaction(candidate: MatchCandidate & {
  category: string;
  id?: string | null;
}): RuleDraft | null {
  if (!canCreateRuleFrom(candidate)) return null;
  const match_text = extractMatchText(candidate);
  const match_account_mask = normalizeAccountMask(candidate.source_account_mask);
  const propertyId = candidate.property_id || null;
  return {
    match_text,
    match_direction: directionFromAmount(candidate.amount),
    match_account_mask,
    match_property_id: match_account_mask ? propertyId : propertyId,
    assign_category: candidate.category,
    assign_property_id: propertyId,
  };
}

export function ruleMatches(rule: Pick<TransactionRule, 'enabled' | 'match_text' | 'match_direction' | 'match_account_mask' | 'match_property_id' | 'archived_at'>, candidate: MatchCandidate) {
  if (rule.enabled === false || rule.archived_at) return false;
  const text = normalizeMatchText(rule.match_text);
  if (!text) return false;
  if (directionFromAmount(candidate.amount) !== rule.match_direction) return false;

  const ruleMask = normalizeAccountMask(rule.match_account_mask);
  const candidateMask = normalizeAccountMask(candidate.source_account_mask);
  if (ruleMask) {
    if (candidateMask) {
      if (!sameAccountMask(ruleMask, candidateMask)) return false;
    } else if (!rule.match_property_id || candidate.property_id !== rule.match_property_id) {
      return false;
    }
  } else if (rule.match_property_id) {
    if (!candidate.property_id || candidate.property_id !== rule.match_property_id) return false;
  }

  return vendorsMatch(text, candidate);
}

export function matchingRules(rules: TransactionRule[], candidate: MatchCandidate) {
  return rules.filter(rule => ruleMatches(rule, candidate));
}

export function sameRuleTarget(rule: Pick<TransactionRule, 'match_text' | 'match_direction' | 'match_account_mask'>, draft: Pick<RuleDraft, 'match_text' | 'match_direction' | 'match_account_mask'>) {
  const ruleMask = normalizeAccountMask(rule.match_account_mask);
  const draftMask = normalizeAccountMask(draft.match_account_mask);
  return rule.match_direction === draft.match_direction
    && canonicalVendor(rule.match_text) === canonicalVendor(draft.match_text)
    && sameAccountMask(ruleMask, draftMask);
}

export function applyTransactionRules(rules: TransactionRule[], candidate: MatchCandidate, fallbackType: LedgerFlow = 'expense'): RuleApplication {
  const matches = matchingRules(rules.filter(rule => rule.enabled && !rule.archived_at), candidate);
  if (matches.length === 0) return { status: 'none' };
  const categories = [...new Set(matches.map(match => match.assign_category))];
  if (categories.length > 1) return { status: 'conflict', rules: matches };
  const rule = matches.slice().sort((a, b) => normalizeMatchText(b.match_text).length - normalizeMatchText(a.match_text).length)[0];
  const category = rule.assign_category;
  return {
    status: 'match',
    rule,
    category,
    type: transactionTypeForCategory(category, fallbackType),
    needs_review: categoryNeedsReview(category),
    property_id: rule.assign_property_id || candidate.property_id || null,
  };
}

/** Apply rules only when the draft is still unclassified. Preserve existing classifications. */
export function classifyWithRules<T extends { category: string; type: LedgerFlow; needs_review: boolean }>(
  draft: T,
  rules: TransactionRule[],
  candidate: MatchCandidate,
): T & { ruleStatus: RuleApplication['status'] } {
  if (!isUncategorized(draft.category)) return { ...draft, ruleStatus: 'none' };

  const applied = applyTransactionRules(rules, candidate, draft.type);
  if (applied.status === 'match') {
    return {
      ...draft,
      category: applied.category,
      type: applied.type,
      needs_review: applied.needs_review,
      ruleStatus: 'match',
    };
  }
  if (applied.status === 'conflict') {
    return {
      ...draft,
      category: 'Needs Review',
      type: draft.type,
      needs_review: true,
      ruleStatus: 'conflict',
    };
  }
  return { ...draft, ruleStatus: 'none' };
}

export type CategoryPatch = {
  id: string;
  fromCategory: string;
  category: string;
  type: LedgerFlow;
  needs_review: boolean;
};

export type UncategorizedRow = {
  id: string;
  category?: string | null;
  type?: string | null;
  amount?: number | null;
  payee_source?: string | null;
  description?: string | null;
  property_id?: string | null;
  source_account_mask?: string | null;
};

/** A categorized transaction teaches the same vendor, direction, and category. */
export function inferRulesFromHistory(rows: UncategorizedRow[]): TransactionRule[] {
  const groups = new Map<string, { category: string | null; key: string; direction: RuleDirection }>();
  for (const row of rows) {
    if (isUncategorized(row.category)) continue;
    const key = vendorKey(row);
    if (key.length < 4) continue;
    const direction = directionFromAmount(Number(row.amount || 0));
    const id = `${key}|${direction}`;
    const existing = groups.get(id);
    if (!existing) groups.set(id, { category: row.category || null, key, direction });
    else if (existing.category !== row.category) existing.category = null;
  }
  const rules: TransactionRule[] = [];
  for (const [id, group] of groups) {
    if (!group.category) continue;
    rules.push({
      id: `history:${id}`,
      user_id: 'history',
      enabled: true,
      match_text: group.key,
      match_direction: group.direction,
      match_account_mask: null,
      match_property_id: null,
      assign_category: group.category,
      assign_property_id: null,
    });
  }
  return rules;
}

export function rulesForExistingTransactions(saved: TransactionRule[], rows: UncategorizedRow[]) {
  const active = saved.filter(rule => rule.enabled !== false && !rule.archived_at);
  const inferred = inferRulesFromHistory(rows).filter(rule => !active.some(savedRule =>
    savedRule.match_direction === rule.match_direction && vendorsMatch(savedRule.match_text, { payee_source: rule.match_text, description: rule.match_text })
  ));
  return [...active, ...inferred];
}

/** Category update for a row that still needs one. Property is intentionally omitted. */
export function ruleUpdateForUncategorized(row: Omit<UncategorizedRow, 'id'>, rules: TransactionRule[]) {
  if (!isUncategorized(row.category)) return null;
  const fallback: LedgerFlow = row.type === 'income' || row.type === 'transfer' || row.type === 'expense' ? row.type : 'expense';
  const candidate = {
    payee_source: row.payee_source,
    description: row.description,
    amount: Number(row.amount || 0),
    property_id: row.property_id,
    source_account_mask: row.source_account_mask,
  };
  const applied = applyTransactionRules(rules, candidate, fallback);
  const matched = applied.status === 'match' ? applied : applyTransactionRules(rules.map(loosenRule), candidate, fallback);
  if (matched.status !== 'match' || isUncategorized(matched.category)) return null;
  return { category: matched.category, type: matched.type, needs_review: matched.needs_review };
}

export function patchesForUncategorized(rows: UncategorizedRow[], rules: TransactionRule[]): CategoryPatch[] {
  const patches: CategoryPatch[] = [];
  for (const row of rows) {
    const next = ruleUpdateForUncategorized(row, rules);
    if (!next || next.category === row.category) continue;
    patches.push({ id: row.id, fromCategory: row.category || 'Needs Review', ...next });
  }
  return patches;
}

export function describeRuleMatch(rule: Pick<TransactionRule, 'match_text' | 'match_direction' | 'match_account_mask' | 'match_property_id'>, propertyName?: string | null) {
  const direction = rule.match_direction === 'incoming' ? 'Incoming' : 'Outgoing';
  const account = normalizeAccountMask(rule.match_account_mask);
  const accountLabel = account ? `••••${account.slice(-4)}` : propertyName || 'any account';
  return `${direction} · ${rule.match_text} · ${accountLabel}`;
}

export function describeRuleAssignment(rule: Pick<TransactionRule, 'assign_category' | 'assign_property_id'>, propertyName?: string | null) {
  return `${rule.assign_category}${propertyName ? ` · ${propertyName}` : ''}`;
}

function sameAccountMask(left: string | null, right: string | null) {
  if (!left || !right) return !left && !right;
  if (left === right) return true;
  return left.slice(-4) === right.slice(-4);
}

function loosenRule(rule: TransactionRule): TransactionRule {
  return { ...rule, match_account_mask: null, match_property_id: null };
}

function looksLikeNoise(value: string) {
  if (/\b(ach|pos|debit|chk|trace|web id)\b/i.test(value)) return true;
  const letters = value.replace(/[^a-z]/g, '');
  return letters.length >= 10 && letters === letters.toUpperCase().toLowerCase() && /\d{5,}/.test(value);
}

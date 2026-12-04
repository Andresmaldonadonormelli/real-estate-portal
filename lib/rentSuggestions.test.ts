import assert from 'node:assert/strict';
import test from 'node:test';
import { isPendingRentSuggestion } from './rentSuggestions.ts';

test('a generated first-of-month rent suggestion is recognized', () => {
  assert.equal(isPendingRentSuggestion({
    status: 'pending',
    source: 'recurring',
    category: 'Rent',
    import_key: 'recurring-rent:unit-1:2026-12',
  }), true);
});

test('a declined suggestion is included so it can leave the ledger', () => {
  assert.equal(isPendingRentSuggestion({
    status: 'declined',
    source: 'recurring',
    category: 'Rent',
    import_key: 'recurring-rent:unit-1:2026-11',
  }), true);
});

test('posted rent and bank pending activity stay in the ledger', () => {
  assert.equal(isPendingRentSuggestion({
    status: 'posted',
    source: 'recurring',
    category: 'Rent',
    import_key: 'recurring-rent:unit-1:2026-10',
  }), false);
  assert.equal(isPendingRentSuggestion({
    status: 'pending',
    source: 'plaid',
    category: 'Rent',
    import_key: 'plaid:abc',
  }), false);
  assert.equal(isPendingRentSuggestion({
    status: 'pending',
    source: 'recurring',
    category: 'Management Fee',
    import_key: 'management-fee:tx',
  }), false);
});

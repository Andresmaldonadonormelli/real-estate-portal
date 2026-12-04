'use client';
import { useEffect, useMemo, useState } from 'react';
import { supabase } from '@/lib/supabase';
import PageSkeleton from '@/components/common/PageSkeleton';
import { calculateMonthlyTotals, groupTransactionsByMonth } from '@/lib/calculations';
import { formatCurrency, formatMonthYear } from '@/lib/formatters';
import type { Transaction } from '@/lib/types';
import { dropPendingRentSuggestions } from '@/lib/rentSuggestions';
import { cachedSupabaseRequest, TRANSACTION_FIELDS } from '@/lib/supabaseData';

export default function StatementsTab({ selectedPropertyId }:{ selectedPropertyId:string }) {
  const [transactions,setTransactions]=useState<Transaction[]>([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');
  useEffect(()=>{(async()=>{
    setLoading(true); setError('');
    let q=supabase.from('transactions').select(TRANSACTION_FIELDS).is('archived_at',null).order('transaction_date',{ascending:false}).limit(2000);
    if(selectedPropertyId) q=q.eq('property_id',selectedPropertyId);
    const {data,error}=await cachedSupabaseRequest(`statements:${selectedPropertyId||'all'}`,async()=>await q);
    if(error)setError(error.message); else setTransactions(dropPendingRentSuggestions((data||[]) as Transaction[]));
    setLoading(false);
  })();},[selectedPropertyId]);

  const months=useMemo(()=>Object.entries(groupTransactionsByMonth(transactions)).sort(([a],[b])=>b.localeCompare(a)).map(([key,txs])=>{
    const totals=calculateMonthlyTotals(txs);
    return {key,year:Number(key.slice(0,4)),month:Number(key.slice(5,7)),count:txs.length,...totals};
  }),[transactions]);

  if(loading)return <PageSkeleton variant="ledger"/>;
  if(error)return <div style={{padding:12,color:'var(--danger)',border:'1px solid var(--danger)',borderRadius:'var(--radius-control-compact)'}}>{error}</div>;
  if(!months.length)return <div className="ledger-open-empty">No statement data yet. Statements will populate from your ledger transactions.</div>;
  return <div className="statement-feed">{months.map(m=><div className="statement-feed-row" key={m.key}>
    <div className="statement-month"><div>{formatMonthYear(m.year,m.month)}</div><span>{m.count} transactions</span></div>
    <div className="statement-metrics"><Metric label="Income" value={formatCurrency(m.income)} tone="positive"/><Metric label="Expenses" value={formatCurrency(m.expense)} tone="negative"/><Metric label="Net" value={formatCurrency(m.net)} tone={m.net>=0?'positive':'negative'} strong /></div>
  </div>)}</div>;
}
function Metric({label,value,strong=false,tone}:{label:string;value:string;strong?:boolean;tone?:'positive'|'negative'}){return <div className={`statement-metric ${strong?'strong':''}`}><span>{label}</span><strong className={tone==='positive'?'amount-positive':tone==='negative'?'amount-negative':''}>{value}</strong></div>}

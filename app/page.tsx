'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import PageSkeleton from '@/components/common/PageSkeleton';
import { useAuth } from '@/components/auth/AuthContext';
import { supabase } from '@/lib/supabase';
import { calculatePortfolioStats, calculateMonthlyTotals } from '@/lib/calculations';
import { formatCurrency, shortPropertyName } from '@/lib/formatters';
import type { Property, Unit, Transaction, PropertyDocument } from '@/lib/types';
import { withTimeout } from '@/lib/async';
import { Banknote, Landmark, Wrench, Zap, ShieldCheck, Receipt, FileText, Building2, Hammer, Scale, WalletCards, CircleDollarSign, ClipboardCheck, RotateCcw, X, TrendingDown, TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react';
import AddTransactionModal from '@/components/transactions/AddTransactionModal';
import TransactionDetailModal from '@/components/transactions/TransactionDetailModal';
import Toast from '@/components/common/Toast';
import { categoryKey, isTransferTransaction, isUncategorized } from '@/lib/accounting';
import { looksLikeBankDescriptor, transactionDisplayName } from '@/lib/transactionLabels';
import { settleRentCollection } from '@/lib/rentCollection';
import PortfolioLanding from '@/components/dashboard/PortfolioLanding';
import { DailyBrief } from '@/components/dashboard/OverviewBrief';
import { buildOverviewBrief } from '@/lib/overviewBrief';
import { usePortfolioScope } from '@/components/layout/PortfolioScope';
import { parseProfile, type PropertyProfile } from '@/lib/propertyProfile';
import { buildMonthlyFinancialHistory, type HistoryPeriod } from '@/lib/financialHistory';
import { applyCategoryPatches, applyRememberedRules } from '@/lib/categoryRules';
import { dropPendingRentSuggestions } from '@/lib/rentSuggestions';
import { cachedSupabaseRequest, DOCUMENT_FIELDS, historyStart, invalidateSupabaseCache, PROPERTY_FIELDS, TRANSACTION_FIELDS, UNIT_FIELDS } from '@/lib/supabaseData';

type DailyInsight={id:string;kicker:'Changed'|'Watch'|'Progress';title:string;detail:string;tone:'positive'|'warning'|'neutral';kind:'rent'|'expense'|'occupancy';href:string;opened?:boolean;resolved?:boolean};

export default function Dashboard() {
  const router = useRouter();
  const { user } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [profiles, setProfiles] = useState<Record<string, PropertyProfile>>({});
  const [units, setUnits] = useState<Unit[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [documents, setDocuments] = useState<PropertyDocument[]>([]);
  const [cashPeriod, setCashPeriod] = useState<HistoryPeriod>('6M');
  const { propertyId: cashPropertyId } = usePortfolioScope();
  const [briefDirection,setBriefDirection]=useState<'next'|'previous'>('next');
  const [catchUpSince, setCatchUpSince] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [activeTransaction,setActiveTransaction]=useState<Transaction|null>(null);
  const [detailEditing,setDetailEditing]=useState(false);
  const [toast,setToast]=useState('');
  const [dismissedInsightIds,setDismissedInsightIds]=useState<string[]>([]);
  const [briefItems,setBriefItems]=useState<DailyInsight[]>([]);
  const [briefUpdatedAt,setBriefUpdatedAt]=useState<Date|null>(null);
  const [briefIndex,setBriefIndex]=useState(0);
  const briefTouchStart=useRef<{x:number;y:number}|null>(null);
  const briefSwipeHandled=useRef(false);
  const [rentExpanded,setRentExpanded]=useState(false);
  const visitRecorded=useRef(false);

  const initializeDashboardVisit = useCallback(async (props:Property[],unitRows:Unit[],txRows:Transaction[],docRows:PropertyDocument[]) => {
    const now=new Date(); const nowIso=now.toISOString();
    const sessionKey=`re-portal:dashboard-session:${user.id}`; const activityKey=`re-portal:dashboard-activity:${user.id}`; const snapshotKey=`re-portal:dashboard-brief:${user.id}`;
    const priorActivity=Number(window.localStorage.getItem(activityKey)||0); const newSession=!window.sessionStorage.getItem(sessionKey); const newVisit=newSession||!priorActivity||(now.getTime()-priorActivity)>=30*60*1000;
    window.sessionStorage.setItem(sessionKey,'1'); window.localStorage.setItem(activityKey,String(now.getTime()));
    if(!newVisit){
      setCatchUpSince(priorActivity?new Date(priorActivity).toISOString():null);
      try{const saved=JSON.parse(window.sessionStorage.getItem(snapshotKey)||'null');if(saved?.items){setBriefItems(saved.items);setBriefUpdatedAt(new Date(saved.updatedAt));return;}}catch{}
      return;
    }
    let previousVisit:string|null=null; let events:any[]=[];
    try{const visit=await supabase.from('dashboard_visits').select('last_seen_at,current_visit_started_at').eq('user_id',user.id).maybeSingle();previousVisit=(visit.data as any)?.current_visit_started_at||(visit.data as any)?.last_seen_at||null;if(previousVisit){const eventResult=await supabase.from('app_events').select('id,event_type,entity_type,entity_id,property_id,unit_id,occurred_at,metadata').gt('occurred_at',previousVisit).order('occurred_at',{ascending:false}).limit(50);if(!eventResult.error)events=eventResult.data||[];}}catch{}
    setCatchUpSince(previousVisit);
    const items=buildDailyBrief(props,unitRows,txRows,docRows,events,previousVisit,now); const snapshot={items,updatedAt:nowIso};
    window.sessionStorage.setItem(snapshotKey,JSON.stringify(snapshot)); setBriefItems(items); setBriefUpdatedAt(now);
    try{await supabase.from('dashboard_visits').upsert({user_id:user.id,previous_visit_at:previousVisit,current_visit_started_at:nowIso,last_seen_at:nowIso,brief_items:items,brief_opened_ids:[],brief_resolved_ids:[],updated_at:nowIso},{onConflict:'user_id'});}catch{}
  },[user.id]);

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const [p,u,t,d] = await withTimeout(Promise.all([
        cachedSupabaseRequest('shared:properties',async()=>await supabase.from('properties').select(PROPERTY_FIELDS).is('archived_at',null).order('address')),
        cachedSupabaseRequest('dashboard:units',async()=>await supabase.from('units').select(`${UNIT_FIELDS},lease_end_date`).is('archived_at',null).order('unit_number')),
        cachedSupabaseRequest('dashboard:transactions',async()=>await supabase.from('transactions').select(TRANSACTION_FIELDS).is('archived_at',null).gte('transaction_date',historyStart(121)).order('transaction_date',{ascending:false})),
        cachedSupabaseRequest('dashboard:documents',async()=>await supabase.from('documents').select(DOCUMENT_FIELDS).is('archived_at',null).order('created_at',{ascending:false})),
      ]), 8000, 'Dashboard data took too long to load. Please retry.');
      const err=p.error||u.error||t.error||d.error; if(err) throw err;
      const props=(p.data||[]) as Property[]; const unitRows=(u.data||[]) as Unit[]; const txRows=(t.data||[]) as Transaction[];
      const profileResult = await cachedSupabaseRequest('dashboard:property-profiles', async () => {
        const extended = await supabase.from('properties').select('id,property_profile').is('archived_at', null);
        if (extended.error) return { data: [] as { id: string; property_profile?: unknown }[], error: null };
        return extended;
      });
      const profileMap: Record<string, PropertyProfile> = {};
      ((profileResult.data || []) as { id: string; property_profile?: unknown }[]).forEach(row => { profileMap[row.id] = parseProfile(row.property_profile); });
      setProfiles(profileMap);

      // Show the useful dashboard as soon as the core data arrives.
      const docRows=(d.data||[]) as PropertyDocument[];
      let visibleTx=dropPendingRentSuggestions(txRows);
      try{const patches=await applyRememberedRules(user.id,undefined,visibleTx);visibleTx=applyCategoryPatches(visibleTx,patches);}catch{/* Dashboard totals still render when a rule cannot be applied. */}
      setProperties(props); setUnits(unitRows); setTransactions(visibleTx); setDocuments(docRows); setLoading(false);
      if(!visitRecorded.current){visitRecorded.current=true;void initializeDashboardVisit(props,unitRows,visibleTx,docRows);}
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load the dashboard.');
      setLoading(false);
    }
  },[initializeDashboardVisit]);

  useEffect(()=>{load();},[load]);

  const stats=useMemo(()=>calculatePortfolioStats(properties,units,transactions),[properties,units,transactions]);
  const currentMonth=`${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}`;
  const formatKpiCurrency=(value:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(Math.round(value));
  const postedThisMonth=useMemo(()=>transactions.filter(t=>t.transaction_date.startsWith(currentMonth)&&(t.status||'posted')==='posted'),[transactions,currentMonth]);
  const monthlyTotals=useMemo(()=>calculateMonthlyTotals(postedThisMonth),[postedThisMonth]);
  const unitMap=useMemo(()=>Object.fromEntries(units.map(u=>[u.id,u])),[units]);

  const actionItems=useMemo(()=>{
    const items:{id:string;kind:'rent'|'document'|'review';title:string;detail:string;actionLabel?:string;propertyId?:string;days?:number;test?:boolean}[]=[];
    const today=new Date(); today.setHours(0,0,0,0);
    documents.filter(d=>d.expires_at).forEach(doc=>{const due=new Date(`${doc.expires_at}T12:00:00`);const days=Math.ceil((due.getTime()-today.getTime())/86400000);const remind=Number(doc.reminder_days||60);if(days<=remind){const prop=properties.find(p=>p.id===doc.property_id);items.push({id:`doc-${doc.id}`,kind:'document',title:days<0?`${doc.category} expired`:days===0?`${doc.category} due today`:`${doc.category} due in ${days} days`,detail:`${prop?.address||'Property'} · ${doc.title}`,days});}});
    const posted=transactions.filter(tx=>(tx.status||'posted')==='posted');const newImports=posted.filter(tx=>tx.source==='plaid'&&tx.is_new_import);const needsCategory=posted.filter(tx=>!(tx.source==='plaid'&&tx.is_new_import)&&isUncategorized(tx.category));
    if(newImports.length){items.push({id:'new-bank-imports',kind:'review',title:`${newImports.length} new bank transaction${newImports.length===1?'':'s'}`,detail:'Review newly imported bank activity.',actionLabel:'Review',days:-501});}
    if(needsCategory.length){items.push({id:'needs-category',kind:'review',title:`${needsCategory.length} transaction${needsCategory.length===1?' needs':'s need'} a category`,detail:`Categorize ${needsCategory.length===1?'it':'them'} before reporting.`,actionLabel:'Review',days:-500});}
    return items.sort((a,b)=>(a.days??999)-(b.days??999));
  },[documents,properties,transactions]);

  const expectedMonthlyRent=useMemo(()=>units.filter(unit=>unit.occupied).reduce((sum,unit)=>sum+Math.max(0,Number(unit.current_rent||0)),0),[units]);
  const now=new Date();
  const daysInMonth=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();
  const rentEarned=expectedMonthlyRent*(now.getDate()/daysInMonth);
  const dailyRent=expectedMonthlyRent/daysInMonth;
  const nonRentIncome=postedThisMonth.filter(tx=>tx.type==='income'&&tx.category!=='Rent'&&!isTransferTransaction(tx)).reduce((sum,tx)=>sum+Math.max(0,Number(tx.amount||0)),0);
  const projectedMonthEnd=expectedMonthlyRent+nonRentIncome-monthlyTotals.expense;

  const visibleDailyInsights=briefItems;
  const activeBrief=visibleDailyInsights.length?visibleDailyInsights[Math.min(briefIndex,visibleDailyInsights.length-1)]:null;

  async function dismissDailyInsight(id:string){
    const todayKey=localDateKey(new Date());
    const next=Array.from(new Set([...dismissedInsightIds,id]));
    setDismissedInsightIds(next);
    setBriefItems(items=>items.filter(item=>item.id!==id));
    setBriefIndex(index=>Math.max(0,Math.min(index,visibleDailyInsights.length-2)));
    try{window.localStorage.setItem(`re-portal:dismissed-insights:${user.id}:${todayKey}`,JSON.stringify(next));}catch{}
    try{await supabase.from('dashboard_visits').upsert({user_id:user.id,dismissed_insight_ids:next,dismissed_for_date:todayKey,updated_at:new Date().toISOString()},{onConflict:'user_id'});}catch{}
  }
  async function openDailyInsight(id:string){
    setBriefItems(items=>items.map(item=>item.id===id?{...item,opened:true}:item));
    try{const visit=await supabase.from('dashboard_visits').select('brief_opened_ids').eq('user_id',user.id).maybeSingle();const ids=Array.from(new Set([...(Array.isArray((visit.data as any)?.brief_opened_ids)?(visit.data as any).brief_opened_ids:[]),id]));await supabase.from('dashboard_visits').update({brief_opened_ids:ids,updated_at:new Date().toISOString()}).eq('user_id',user.id);}catch{}
  }

  const cashFlow=useMemo(()=>buildMonthlyFinancialHistory(transactions,cashPeriod,cashPropertyId),[transactions,cashPeriod,cashPropertyId]);
  const currentCashFlow=cashFlow[cashFlow.length-1];
  const scopedTransactions=useMemo(()=>cashPropertyId?transactions.filter(tx=>tx.property_id===cashPropertyId):transactions,[transactions,cashPropertyId]);
  const scopedUnits=useMemo(()=>cashPropertyId?units.filter(unit=>unit.property_id===cashPropertyId):units,[units,cashPropertyId]);
  const scopedDocuments=useMemo(()=>cashPropertyId?documents.filter(document=>document.property_id===cashPropertyId):documents,[documents,cashPropertyId]);
  const scopedProperties=useMemo(()=>cashPropertyId?properties.filter(property=>property.id===cashPropertyId):properties,[properties,cashPropertyId]);
  const overviewBrief=useMemo(()=>buildOverviewBrief({properties:scopedProperties,units:scopedUnits,transactions:scopedTransactions,documents:scopedDocuments,propertyId:cashPropertyId,since:catchUpSince}),[scopedProperties,scopedUnits,scopedTransactions,scopedDocuments,cashPropertyId,catchUpSince]);
  const postedScoped=useMemo(()=>scopedTransactions.filter(tx=>(tx.status||'posted')==='posted'),[scopedTransactions]);
  const monthRent=useMemo(()=>postedScoped.filter(tx=>tx.transaction_date.startsWith(currentMonth)&&tx.type==='income'&&categoryKey(tx.category)==='rent'),[postedScoped,currentMonth]);
  const rentCollected=useMemo(()=>monthRent.reduce((sum,tx)=>sum+Math.abs(Number(tx.amount||0)),0),[monthRent]);
  const rentPicture=useMemo(()=>{
    const monthExpenses=postedScoped.filter(tx=>tx.type==='expense'&&!isTransferTransaction(tx)&&tx.transaction_date.startsWith(currentMonth));
    const settleProperty=(propertyId:string,expected:number)=>settleRentCollection({
      expected,
      net:monthRent.filter(tx=>tx.property_id===propertyId).reduce((sum,tx)=>sum+Math.abs(Number(tx.amount||0)),0),
      expenses:monthExpenses.filter(tx=>tx.property_id===propertyId),
      deposits:monthRent.filter(tx=>tx.property_id===propertyId),
      feePercent:properties.find(property=>property.id===propertyId)?.management_fee_percent,
    });
    if(cashPropertyId){
      const expected=scopedUnits.filter(unit=>unit.occupied).reduce((sum,unit)=>sum+Math.max(0,Number(unit.current_rent||0)),0);
      const settled=settleProperty(cashPropertyId,expected);
      const covered=settled.unpaid<0.5&&expected>0.5;
      const rows=scopedUnits.map(unit=>{
        const occupied=Boolean(unit.occupied);
        const unitExpected=occupied?Math.max(0,Number(unit.current_rent||0)):0;
        const unitNet=monthRent.filter(tx=>tx.unit_id===unit.id).reduce((sum,tx)=>sum+Math.abs(Number(tx.amount||0)),0);
        const status=!occupied?'Vacant':(covered||unitNet+0.5>=unitExpected)&&unitExpected>0.5?'Paid':unitExpected>0.5?'Outstanding':'Vacant';
        return {id:unit.id,name:unit.unit_number||'Unit',occupancy:occupied?'Occupied':'Vacant',status,statusLabel:status,reason:''};
      });
      return {...settled,rows};
    }
    const rows=properties.flatMap(property=>{
      const propertyUnits=scopedUnits.filter(unit=>unit.property_id===property.id);
      if(!propertyUnits.length) return [];
      const occupiedCount=propertyUnits.filter(unit=>unit.occupied).length;
      const expected=propertyUnits.filter(unit=>unit.occupied).reduce((sum,unit)=>sum+Math.max(0,Number(unit.current_rent||0)),0);
      const settled=settleProperty(property.id,expected);
      const status=occupiedCount===0?'Vacant':occupiedCount<propertyUnits.length?'Mixed':settled.unpaid<0.5?'Paid':'Outstanding';
      const statusLabel=status==='Mixed'?`${occupiedCount}/${propertyUnits.length} occupied`:status;
      return [{id:property.id,name:shortPropertyName(property.address),occupancy:`${occupiedCount}/${propertyUnits.length} units occupied`,status,statusLabel,reason:settled.deductions>0.5?settled.reason:'',expected:settled.expected,net:settled.net,gross:settled.gross,deductions:settled.deductions,unpaid:settled.unpaid}];
    });
    const totals=rows.reduce((sum,row)=>({expected:sum.expected+row.expected,net:sum.net+row.net,gross:sum.gross+row.gross,deductions:sum.deductions+row.deductions,unpaid:sum.unpaid+row.unpaid}),{expected:0,net:0,gross:0,deductions:0,unpaid:0});
    return {...totals,reason:'',rows};
  },[cashPropertyId,currentMonth,monthRent,postedScoped,properties,scopedUnits]);
  const monthComparison=useMemo(()=>buildMonthlyFinancialHistory(transactions,'6M',cashPropertyId),[transactions,cashPropertyId]);
  const comparisonCurrent=monthComparison[monthComparison.length-1];
  const comparisonPrevious=monthComparison[monthComparison.length-2];
  const rentForMonth=(key?:string)=>postedScoped.filter(tx=>Boolean(key)&&tx.transaction_date.startsWith(key||'')&&tx.type==='income'&&categoryKey(tx.category)==='rent').reduce((sum,tx)=>sum+Math.abs(Number(tx.amount||0)),0);
  const rentChange=monthOverMonth(rentForMonth(comparisonCurrent?.key),rentForMonth(comparisonPrevious?.key),'higher-better');
  const expenseChange=monthOverMonth(comparisonCurrent?.operatingExpenses||0,comparisonPrevious?.operatingExpenses||0,'lower-better');
  const cashChange=monthOverMonth(comparisonCurrent?.cashFlow||0,comparisonPrevious?.cashFlow||0,'higher-better');
  const expenseMonthKey=currentMonth;
  const ledgerHref=cashPropertyId?`/ledger?property=${cashPropertyId}`:'/ledger';
  const reviewHref=cashPropertyId?`/ledger?property=${cashPropertyId}&review=1`:'/ledger?review=1';
  const expenseBreakdown=useMemo(()=>{
    const current=new Map(DASHBOARD_EXPENSE_ROWS.map(row=>[row.key,0]));
    postedScoped.forEach(tx=>{
      if(tx.type!=='expense'||isTransferTransaction(tx)||!tx.transaction_date.startsWith(expenseMonthKey)) return;
      const group=dashboardExpenseGroup(tx.category||'');
      if(!group) return;
      current.set(group,(current.get(group)||0)+Math.abs(Number(tx.amount||0)));
    });
    const total=[...current.values()].reduce((sum,amount)=>sum+amount,0);
    const rows=DASHBOARD_EXPENSE_ROWS.map(row=>{
      const amount=current.get(row.key)||0;
      return {...row,amount,share:total?amount/total:0,review:row.key==='uncategorized'&&amount>0.5};
    });
    return {rows,total};
  },[expenseMonthKey,postedScoped]);
  const recentItems=postedScoped.filter(tx=>tx.transaction_date.startsWith(currentMonth)).map(tx=>{
    const property=properties.find(p=>p.id===tx.property_id);
    const unit=tx.unit_id?unitMap[tx.unit_id]:undefined;
    const category=!tx.category||/needs review|uncategor/i.test(tx.category)?'Uncategorized':tx.category;
    const vendor=friendlyVendor(tx,category);
    const support=supportingLine(tx,category,vendor);
    const propertyName=property?shortPropertyName(property.address):'Portfolio';
    return {id:tx.id,title:vendor,detail:`${property?.address||'Portfolio'}${unit?.unit_number?` · ${unit.unit_number}`:''}`,meta:isUncategorized(tx.category)?'Category needed':category,vendor,support,property:propertyName,category,date:new Date(`${tx.transaction_date}T12:00:00`).toLocaleDateString('en-US',{month:'short',day:'numeric'}),amount:tx.amount,type:tx.type,href:cashPropertyId?`/ledger?property=${cashPropertyId}`:'/ledger'};
  });
  const monthNet=currentCashFlow?.cashFlow||0;
  const monthNetTone=monthNet>0?'positive':monthNet<0?'negative':'';
  const collectedRatio=rentPicture.expected>0.5?rentPicture.gross/rentPicture.expected:null;
  const collectedPercent=collectedRatio===null?null:Math.round(collectedRatio*100);
  const rentBar=collectedRatio===null?0:Math.min(100,collectedRatio*100);
  return <div className="dashboard-operating">
    {error&&<div className="dashboard-retry-box" style={errorBox}><span>{error}</span><button type="button" className="product-secondary-button" onClick={()=>location.reload()}>Try again</button></div>}
    {loading?<PageSkeleton variant="dashboard"/>:<div className="landing-stack">
      <DailyBrief brief={overviewBrief} />
      <PortfolioLanding properties={scopedProperties} units={scopedUnits} transactions={scopedTransactions} profiles={profiles} documents={scopedDocuments} />
    </div>}
    {activeTransaction&&!detailEditing&&!showQuickAdd&&<TransactionDetailModal transaction={activeTransaction} properties={properties} units={units} transactions={transactions} onClose={()=>{setActiveTransaction(null);setDetailEditing(false)}} onEdit={()=>setDetailEditing(true)} onSaved={async message=>{invalidateSupabaseCache();await load();setToast(message||'Transaction updated')}} onArchived={async (message,id,phase)=>{const archivedId=id||activeTransaction.id;if(phase!=='complete'&&archivedId)setTransactions(rows=>rows.filter(row=>row.id!==archivedId));if(phase==='complete'){invalidateSupabaseCache();setToast(message||'Transaction deleted')}}} onArchiveFailed={(tx,error)=>{setTransactions(rows=>rows.some(row=>row.id===tx.id)?rows:[tx,...rows]);setToast(error);invalidateSupabaseCache()}}/>}
    {(showQuickAdd||(activeTransaction&&detailEditing))&&<AddTransactionModal userId={user.id} properties={properties} units={units} transaction={detailEditing?activeTransaction:null} onClose={()=>{if(detailEditing){setDetailEditing(false);return;}setShowQuickAdd(false);setActiveTransaction(null)}} onSaved={async message=>{invalidateSupabaseCache();await load();setToast(message||'Transaction updated');setShowQuickAdd(false);setActiveTransaction(null);setDetailEditing(false)}} onArchived={async (message,id,phase)=>{const archivedId=id||activeTransaction?.id;if(phase!=='complete'&&archivedId)setTransactions(rows=>rows.filter(row=>row.id!==archivedId));if(phase==='complete'){invalidateSupabaseCache();setToast(message||'Transaction deleted')}}} onArchiveFailed={(tx,error)=>{setTransactions(rows=>rows.some(row=>row.id===tx.id)?rows:[tx,...rows]);setToast(error);invalidateSupabaseCache()}}/>}
    {toast&&<Toast message={toast} onClose={()=>setToast('')}/>}
  </div>;
}
const DASHBOARD_EXPENSE_ROWS=[
  {key:'maintenance',label:'Repairs & Maintenance',color:'var(--dashboard-expense-maintenance)'},
  {key:'management',label:'Management Fees',color:'var(--dashboard-expense-management)'},
  {key:'utilities',label:'Utilities',color:'var(--dashboard-expense-utilities)'},
  {key:'other',label:'Other',color:'var(--dashboard-expense-other)'},
  {key:'uncategorized',label:'Uncategorized',color:'var(--dashboard-expense-uncategorized)'},
] as const;
function dashboardExpenseGroup(category:string){
  if(!category||/needs review|uncategor/i.test(category)) return 'uncategorized';
  const key=categoryKey(category);
  if(['mortgage-interest','mortgage-principal','mortgage','extra-principal','insurance','taxes','capex','distribution'].includes(key)) return '';
  if(key==='maintenance'||key==='management'||key==='utilities') return key;
  return 'other';
}
function rentRowStatus(received:number,expected:number,vacant=false){
  if(vacant&&received<0.5) return 'Vacant' as const;
  if(expected>0.5&&received+0.5>=expected) return 'Collected' as const;
  if(received>0.5&&expected>received+0.5) return 'Partial' as const;
  if(expected>0.5&&received<0.5) return 'Outstanding' as const;
  return null;
}
function friendlyVendor(tx:Transaction,category:string){
  const payee=(tx.payee_source||'').trim();
  const description=(tx.description||'').trim();
  if(tx.source==='plaid') return transactionDisplayName(tx)||category;
  if(payee&&!looksLikeBankDescriptor(payee)) return payee;
  if(description&&!looksLikeBankDescriptor(description)) return description;
  return category;
}
function supportingLine(tx:Transaction,category:string,vendor:string){
  const key=categoryKey(tx.category||'');
  let line='';
  if(key==='rent'&&tx.type==='income') line='Rent received';
  else if(/auto-?pay/i.test(`${tx.description||''} ${tx.notes||''} ${tx.payee_source||''}`)||tx.source==='recurring') line='Auto-pay';
  else if(tx.source==='plaid'){
    const payee=(tx.payee_source||'').trim();
    const hidden=!payee||looksLikeBankDescriptor(payee)||looksLikeBankDescriptor(tx.description||'');
    line=hidden?'Bank activity':category==='Uncategorized'?'':category;
  }
  else if(vendor.toLowerCase()===category.toLowerCase()) line=tx.type==='income'?'Income':'Expense';
  else line=category;
  return line.toLowerCase()===vendor.toLowerCase()?'':line;
}
function monthOverMonth(current:number,previous:number,direction:'higher-better'|'lower-better'){
  const delta=current-previous;
  const neutral={text:'No change from last month',tone:'neutral' as const,delta:'',rest:''};
  if(Math.abs(delta)<0.5) return neutral;
  if(Math.abs(previous)<0.5) return {text:'No prior month to compare',tone:'neutral' as const,delta:'',rest:''};
  const pct=(delta/Math.abs(previous))*100;
  if(Math.abs(pct)<0.05) return neutral;
  const signed=`${pct>0?'+':'−'}${Math.abs(pct).toFixed(1)}%`;
  const improved=direction==='higher-better'?pct>0:pct<0;
  return {delta:signed,rest:'from last month',text:`${signed} from last month`,tone:improved?'positive' as const:'negative' as const};
}
function SummaryChange({change}:{change:ReturnType<typeof monthOverMonth>}){
  if(change.tone==='neutral') return <><small className="dashboard-kpi-full">{change.text}</small><small className="dashboard-kpi-short" aria-hidden="true"/></>;
  return <><small className="dashboard-kpi-full"><b className={`amount-${change.tone}`}>{change.delta}</b> {change.rest}</small><small className="dashboard-kpi-short"><b className={`amount-${change.tone}`}>{change.delta}</b></small></>;
}
function expenseCategoryLabel(key:string,raw:string){
  const labels:Record<string,string>={
    management:'Management Fee',
    leasing:'Leasing Fee',
    maintenance:'Repairs & Maintenance',
    utilities:'Utilities',
    insurance:'Insurance',
    taxes:'Property Taxes',
    legal:'Legal & Professional',
    review:'Other Expense',
    contribution:'Owner Contribution',
    refund:'Refund',
    'other-income':'Other Income',
  };
  return labels[key]||raw||'Other';
}
function expenseColor(key:string,uncategorized:boolean,index:number){
  if(uncategorized) return 'var(--dashboard-series-uncategorized)';
  const colors:Record<string,string>={
    maintenance:'var(--dashboard-series-maintenance)',
    management:'var(--dashboard-series-management)',
    utilities:'var(--dashboard-series-utilities)',
    insurance:'var(--dashboard-series-insurance)',
    taxes:'var(--dashboard-series-taxes)',
    legal:'var(--dashboard-series-legal)',
    leasing:'var(--dashboard-series-leasing)',
  };
  const fallback=['var(--dashboard-series-insurance)','var(--dashboard-series-utilities)','var(--dashboard-series-maintenance)','var(--dashboard-series-management)','var(--dashboard-series-taxes)','var(--dashboard-series-legal)'];
  return colors[key]||fallback[index%fallback.length];
}
function PulseMetric({label,value,tone}:{label:string;value:string;tone?:'positive'|'negative'}){return <div className="pulse-metric"><span>{label}</span><strong className={tone?`amount-${tone}`:''}>{value}</strong></div>}
function formatRailCurrency(value:number){return formatCurrency(Math.round(value)).replace(/\.00$/,'')}
function CountUpCurrency({value}:{value:number}){
  const [display,setDisplay]=useState(0);
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setDisplay(value);return;}
    let frame=0;const started=performance.now();const duration=700;
    const tick=(time:number)=>{const progress=Math.min(1,(time-started)/duration);const eased=1-Math.pow(1-progress,3);setDisplay(value*eased);if(progress<1)frame=requestAnimationFrame(tick);};
    frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame);
  },[value]);
  return <strong className="pulse-earned-value" aria-label={formatCurrency(value)}>{formatCurrency(display)}</strong>;
}
function DashboardCategoryIcon({category}:{category:string}){const props={size:19,strokeWidth:1.8};const key=categoryKey(category);const Icon=key==='rent'?Banknote:key.startsWith('mortgage')?Landmark:key==='maintenance'?Wrench:key==='utilities'?Zap:key==='insurance'?ShieldCheck:key==='management'?ClipboardCheck:key==='leasing'?Receipt:key==='taxes'?Building2:key==='capex'?Hammer:key==='legal'?Scale:key==='distribution'?WalletCards:key==='other-income'?CircleDollarSign:key==='refund'?RotateCcw:key==='review'?ClipboardCheck:FileText;return <span className="ledger-category-icon recent-category-icon" data-category={key} aria-hidden="true"><Icon {...props}/></span>}
function ActionIcon({kind,title}:{kind:'rent'|'document'|'review';title:string}){const props={size:19,strokeWidth:1.8};const lower=title.toLowerCase();const Icon=kind==='rent'?Banknote:kind==='review'?ClipboardCheck:lower.includes('insurance')?ShieldCheck:lower.includes('lease')?FileText:ClipboardCheck;const actionTone=kind==='rent'?'rent':kind==='review'?'review':lower.includes('insurance')?'insurance':lower.includes('lease')?'lease':'document';return <span className="action-icon" data-action={actionTone} aria-hidden="true"><Icon {...props}/></span>}

function localDateKey(date:Date){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}

function buildDailyBrief(properties:Property[],units:Unit[],transactions:Transaction[],documents:PropertyDocument[],events:any[],previousVisit:string|null,now:Date):DailyInsight[]{
  const since=previousVisit?new Date(previousVisit).getTime():0; const month=now.toISOString().slice(0,7); const items:DailyInsight[]=[]; const recentEvents=events.filter(event=>new Date(event.occurred_at).getTime()>since);
  const changedTx=transactions.filter(tx=>tx.source!=='plaid'&&new Date(tx.confirmed_at||tx.created_at||0).getTime()>since&&(tx.status||'posted')!=='pending'); const rentEvent=recentEvents.find(event=>event.event_type==='rent_confirmed'||event.event_type==='rent_declined');
  if(rentEvent){const property=properties.find(p=>p.id===rentEvent.property_id);items.push({id:`changed-${rentEvent.id}`,kicker:'Changed',title:rentEvent.event_type==='rent_confirmed'?'Rent was confirmed':'Rent confirmation was declined',detail:property?.address||'Portfolio rent',tone:'positive',kind:'rent',href:rentEvent.property_id?`/ledger?property=${rentEvent.property_id}`:'/ledger'});}
  else if(changedTx.length){items.push({id:`changed-transactions-${since}`,kicker:'Changed',title:`${changedTx.length} transaction${changedTx.length===1?' was':'s were'} added or updated`,detail:'Since your previous visit',tone:'neutral',kind:'expense',href:'/ledger'});}
  else {const changedDocs=documents.filter(doc=>new Date(doc.created_at||0).getTime()>since);if(changedDocs.length)items.push({id:`changed-docs-${since}`,kicker:'Changed',title:`${changedDocs.length} document${changedDocs.length===1?' was':'s were'} added`,detail:'Since your previous visit',tone:'neutral',kind:'occupancy',href:'/ledger?tab=documents'});}
  const vacant=units.filter(unit=>!unit.occupied).map(unit=>{const property=properties.find(p=>p.id===unit.property_id);const start=(unit as any).vacancy_started_at||(unit as any).lease_end_date||property?.purchase_date||unit.created_at;return{unit,property,days:start?Math.max(0,Math.floor((now.getTime()-new Date(`${String(start).slice(0,10)}T12:00:00`).getTime())/86400000)):0};}).filter(item=>item.days>=14).sort((a,b)=>b.days-a.days)[0];
  if(vacant){items.push({id:`watch-vacancy-${vacant.unit.id}`,kicker:'Watch',title:`${vacant.property?.address||vacant.unit.unit_number} has been vacant for at least ${vacant.days} days`,detail:'Based on the best available vacancy date',tone:'warning',kind:'occupancy',href:`/properties/${vacant.unit.property_id}`});}
  else {const negative=properties.map(property=>({property,cash:buildMonthlyFinancialHistory(transactions,'1Y',property.id).reduce((sum,row)=>sum+row.cashFlow,0)})).sort((a,b)=>a.cash-b.cash)[0];if(negative&&negative.cash<0)items.push({id:`watch-cash-${negative.property.id}`,kicker:'Watch',title:`${negative.property.address} has negative trailing cash flow`,detail:`${formatCurrency(negative.cash)} over the last year`,tone:'warning',kind:'expense',href:`/properties/${negative.property.id}`});}
  const postedRent=transactions.filter(tx=>tx.transaction_date.startsWith(month)&&tx.category==='Rent'&&(tx.status||'posted')==='posted');
  if(postedRent.length)items.push({id:`progress-rent-${month}`,kicker:'Progress',title:`${postedRent.length} rent payment${postedRent.length===1?' is':'s are'} posted for ${now.toLocaleString('en-US',{month:'long'})}`,detail:'Counted from posted ledger activity',tone:'positive',kind:'rent',href:'/ledger'});
  else items.push({id:`progress-current-${month}`,kicker:'Progress',title:'Your portfolio records are current',detail:'Rent is added when a payment is posted',tone:'positive',kind:'occupancy',href:'/properties'});
  return items.slice(0,3);
}

const errorBox:React.CSSProperties={padding:12,color:'var(--danger)',border:'1px solid var(--danger)',borderRadius:'var(--radius-control-compact)',marginBottom:18};

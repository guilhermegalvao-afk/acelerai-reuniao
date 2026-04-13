import type { AppState } from '@/types';
import { getBenchmark } from '@/data/benchmarks';

export interface SimResult {
  baseRev: number;
  afterRev: number;
  gain: number;
  afterLeads: number;
  deltaLeads: number;
  deltaConv: number;
  myRoas: number;
  benchRoas: number;
}

export function runSimulation(state: AppState): SimResult {
  const mid = state.idks.mid ? 15000 : (state.mid || 15000);
  const leads = state.idks.leads ? Math.round(mid / 3000 * 10) : (state.leads || 500);
  const conv = state.idks.conv ? 0.05 : (state.conv || 0.05);
  const tick = state.idks.tick ? 3000 : (state.tick || 3000);
  const fatM = state.fat || 30000;

  const baseRev = leads * conv * tick;
  const afterLeads = leads * 1.27;
  const afterConv = conv * 1.18;
  const afterRev = afterLeads * afterConv * tick;
  const gain = Math.min(afterRev - baseRev, fatM * 1.5);

  const b = getBenchmark(state.seg);
  const myRoas = mid > 0 && leads > 0 ? (tick * conv * leads) / mid : 0;

  return {
    baseRev,
    afterRev: baseRev + gain,
    gain,
    afterLeads: Math.round(afterLeads),
    deltaLeads: Math.round(afterLeads - leads),
    deltaConv: Math.round((afterLeads - leads) * conv),
    myRoas,
    benchRoas: b.roas,
  };
}

export function calculateInvestment(avgPib: number, duration: number): { priceMonth: number; total: number } {
  let priceMonth = 3000;
  if (avgPib > 100) priceMonth = 8000;
  else if (avgPib > 50) priceMonth = 6000;
  else if (avgPib > 20) priceMonth = 4500;
  else if (avgPib > 10) priceMonth = 3500;

  return { priceMonth, total: priceMonth * duration };
}

export function calculatePain(state: AppState): {
  incLeads: number;
  addRev: number;
  pain6: number;
} {
  const leads = state.leads || 500;
  const conv = state.conv || 0.05;
  const tick = state.tick || 3000;
  const fatM = state.fat || 30000;
  const incLeads = Math.round(leads * 0.27);
  const addRev = Math.min(incLeads * conv * tick, fatM * 1.5);
  const pain6 = addRev * 6;

  return { incLeads, addRev, pain6 };
}

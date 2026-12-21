import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SAMPLE } from '../data/sample';
import { arr, budgetSummary, packPct, tripStatus } from '../utils/helpers';
const KEY = '@exploregoV1', Ctx = createContext(null);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const clean = (p) => ({ name: typeof p.name === 'string' ? p.name : SAMPLE.name, wishlist: arr(p.wishlist), trips: arr(p.trips), activities: arr(p.activities), expenses: arr(p.expenses), packing: arr(p.packing) });
export function StoreProvider({ children }) {
  const [state, setState] = useState(clean(SAMPLE));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    (async () => {
      try { const raw = await AsyncStorage.getItem(KEY); if (raw) setState(clean(JSON.parse(raw))); } catch (e) {}
      setReady(true);
    })();
  }, []);
  useEffect(() => { if (ready) AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {}); }, [state, ready]);
  const save = useCallback((list, item) => {
    const id = item.id || uid();
    setState((s) => { const cur = arr(s[list]); const has = cur.some((x) => x.id === id);
      return { ...s, [list]: has ? cur.map((x) => (x.id === id ? { ...x, ...item, id } : x)) : [...cur, { ...item, id }] }; });
    return id;
  }, []);
  const remove = useCallback((list, id) => setState((s) => {
    const next = { ...s, [list]: arr(s[list]).filter((x) => x.id !== id) };
    if (list === 'trips') { next.activities = arr(s.activities).filter((a) => a.tripId !== id); next.expenses = arr(s.expenses).filter((a) => a.tripId !== id); }
    return next; }), []);
  const toggleWish = useCallback((id) => setState((s) => { const w = arr(s.wishlist); return { ...s, wishlist: w.includes(id) ? w.filter((x) => x !== id) : [...w, id] }; }), []);
  const setName = useCallback((name) => setState((s) => ({ ...s, name })), []);
  const reset = useCallback((empty) => setState(empty ? { ...clean({}), name: 'Traveler' } : clean(SAMPLE)), []);
  const stats = useMemo(() => {
    const planned = state.trips.filter((t) => tripStatus(t) !== 'completed').length;
    return { trips: state.trips.length, planned, completed: state.trips.length - planned, saved: state.wishlist.length,
      budget: state.trips.reduce((s, t) => s + (Number(t.budget) || 0), 0),
      spent: budgetSummary(0, state.expenses).total, byCat: budgetSummary(0, state.expenses).byCat, pack: packPct(state.packing) };
  }, [state]);
  const value = useMemo(() => ({ ...state, ready, stats, save, remove, toggleWish, setName, reset }), [state, ready, stats, save, remove, toggleWish, setName, reset]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useStore = () => useContext(Ctx);

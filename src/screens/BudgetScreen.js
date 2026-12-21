import React, { useState } from 'react';
import { View } from 'react-native';
import { Text } from '../components/Text';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Card, Btn, Bar, Empty, FormModal, IconBtn, H2 } from '../components/ui';
import TripPicker from './TripPicker';
import { useFX } from '../components/Effects';
import { C, EXP_CATS, EXP_COLORS, EXP_ICONS } from '../constants/theme';
import { useStore } from '../hooks/useStore';
import { budgetSummary, confirm, money } from '../utils/helpers';

export default function BudgetScreen({ route, navigation }) {
  const s = useStore(); const fx = useFX(); const [sel, setSel] = useState(route.params?.tripId); const [form, setForm] = useState(null); const [bf, setBf] = useState(false);
  const trip = s.trips.find((t) => t.id === sel) || s.trips[0];
  const list = trip ? s.expenses.filter((e) => e.tripId === trip.id) : [];
  const b = budgetSummary(trip && trip.budget, list); const over = b.remaining < 0;
  const fields = [{ key: 'title', label: 'Expense name', req: true }, { key: 'amount', label: 'Amount (PHP)', type: 'number', req: true }, { key: 'category', label: 'Category', type: 'chips', req: true, options: EXP_CATS.map((c) => ({ value: c, label: c })) }];
  return (
    <Screen back title="Travel Budget" sub="Amounts are in Philippine Peso." right={trip ? <Btn small icon="add" label="Expense" onPress={() => setForm({ category: 'Food' })} /> : null}>
      {!trip ? <Empty icon="wallet-outline" title="No trips yet" text="Create a trip to set its budget." action={<Btn label="Go to My Trips" onPress={() => navigation.navigate('Tabs', { screen: 'My Trips' })} />} /> : (
        <>
          <TripPicker trips={s.trips} value={trip.id} onChange={setSel} />
          <Card dark style={{ padding: 18 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ flex: 1, minWidth: 0, paddingRight: 8 }}><Text style={{ color: C.cream, opacity: 0.8 }}>Trip budget</Text><Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6} style={{ color: C.white, fontSize: 28, fontWeight: '800', letterSpacing: -0.8 }}>{money(trip.budget)}</Text></View>
              <Btn small kind="gold" label="Edit budget" onPress={() => setBf(true)} />
            </View>
            <View style={{ flexDirection: 'row', marginVertical: 16 }}>
              <View style={{ flex: 1, minWidth: 0 }}><Text style={{ color: C.cream, opacity: 0.8 }}>Spent</Text><Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6} style={{ color: C.gold, fontSize: 20, fontWeight: '800' }}>{money(b.total)}</Text></View>
              <View style={{ flex: 1, minWidth: 0 }}><Text style={{ color: C.cream, opacity: 0.8 }}>{over ? 'Over budget' : 'Remaining'}</Text><Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6} style={{ color: over ? '#FF8A8A' : C.white, fontSize: 20, fontWeight: '800' }}>{money(Math.abs(b.remaining))}</Text></View>
            </View>
            <Bar pct={b.pct} color={over ? '#FF5C5C' : C.gold} track="rgba(255,255,255,0.18)" h={10} />
            <Text style={{ color: C.cream, marginTop: 8 }}>{b.pct}% of budget used</Text>
          </Card>
          <H2>Breakdown</H2>
          <Card>{EXP_CATS.map((c) => { const v = b.byCat[c] || 0; return (
            <View key={c} style={{ marginBottom: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}><Ionicons name={EXP_ICONS[c]} size={16} color={EXP_COLORS[c]} /><Text style={{ flex: 1, marginLeft: 8, color: C.text, fontWeight: '600' }}>{c}</Text><Text style={{ color: C.text, fontWeight: '700' }}>{money(v)}</Text></View>
              <Bar pct={b.total ? (v / b.total) * 100 : 0} color={EXP_COLORS[c]} />
            </View>); })}</Card>
          <H2>Expenses</H2>
          {list.length ? list.map((e) => (
            <Card key={e.id} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8, padding: 12 }}>
              <View style={{ width: 38, height: 38, borderRadius: 10, backgroundColor: EXP_COLORS[e.category] || C.sub, alignItems: 'center', justifyContent: 'center' }}><Ionicons name={EXP_ICONS[e.category] || 'ellipsis-horizontal-circle'} size={18} color={C.white} /></View>
              <View style={{ flex: 1, minWidth: 0, paddingHorizontal: 10 }}><Text style={{ fontWeight: '700', color: C.text }}>{e.title}</Text><Text style={{ color: C.sub, fontSize: 13 }}>{e.category}</Text></View>
              <Text numberOfLines={1} style={{ fontWeight: '800', color: C.text, flexShrink: 0 }}>{money(e.amount)}</Text>
              <IconBtn icon="create-outline" label="Edit expense" onPress={() => setForm({ ...e, amount: String(e.amount) })} />
              <IconBtn icon="trash-outline" color={C.red} label="Delete expense" onPress={() => confirm('Delete expense?', e.title, () => s.remove('expenses', e.id))} />
            </Card>)) : <Empty icon="receipt-outline" title="No expenses yet" text="Add costs as you book and spend." action={<Btn label="Add expense" onPress={() => setForm({ category: 'Food' })} />} />}
          <FormModal visible={!!form} title={form && form.id ? 'Edit expense' : 'New expense'} fields={fields} initial={form} onClose={() => setForm(null)}
            onSave={(v) => { s.save('expenses', { ...(form.id ? { id: form.id } : {}), tripId: trip.id, title: v.title.trim(), amount: Number(v.amount), category: v.category }); setForm(null); if (!form.id) setTimeout(() => fx.pop(), 250); }} />
          <FormModal visible={bf} title="Trip budget" fields={[{ key: 'budget', label: 'Budget (PHP)', type: 'number', req: true }]} initial={{ budget: String(trip.budget) }} onClose={() => setBf(false)}
            onSave={(v) => { s.save('trips', { id: trip.id, budget: Number(v.budget) }); setBf(false); }} />
        </>)}
    </Screen>
  );
}

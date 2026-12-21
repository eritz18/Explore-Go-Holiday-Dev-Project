import React, { useState } from 'react';
import { View, Pressable } from 'react-native';
import { Text } from '../components/Text';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Card, Btn, Empty, FormModal, IconBtn, CheckBox } from '../components/ui';
import { useFX } from '../components/Effects';
import TripPicker from './TripPicker';
import { C } from '../constants/theme';
import { useStore } from '../hooks/useStore';
import { confirm, fmtDate, sortActs, parseDate } from '../utils/helpers';

export default function ItineraryScreen({ route, navigation }) {
  const s = useStore(); const fx = useFX(); const [sel, setSel] = useState(route.params?.tripId);
  const trip = s.trips.find((t) => t.id === sel) || s.trips[0];
  const [form, setForm] = useState(null);
  const acts = trip ? sortActs(s.activities.filter((a) => a.tripId === trip.id)) : [];
  const days = acts.reduce((m, a) => { (m[a.date] = m[a.date] || []).push(a); return m; }, {});
  const fields = [
    { key: 'name', label: 'Activity name', req: true }, { key: 'location', label: 'Location' },
    { key: 'date', label: 'Date', type: 'date', req: true, placeholder: 'YYYY-MM-DD' }, { key: 'time', label: 'Time', type: 'time', placeholder: '09:30' },
    { key: 'notes', label: 'Notes', multiline: true }
  ];
  const validate = (v) => { const d = parseDate(v.date), a = parseDate(trip.start), b = parseDate(trip.end);
    return d && a && b && (d < a || d > b) ? { date: `Choose a date between ${trip.start} and ${trip.end}` } : {}; };
  return (
    <Screen back title="Itinerary" sub="Activities in time order for each trip." right={trip ? <Btn small icon="add" label="Add" onPress={() => setForm({ date: trip.start })} /> : null}>
      {!trip ? <Empty icon="list-outline" title="No trips yet" text="Create a trip first, then plan its activities." action={<Btn label="Go to My Trips" onPress={() => navigation.navigate('Tabs', { screen: 'My Trips' })} />} /> : (
        <>
          <TripPicker trips={s.trips} value={trip.id} onChange={setSel} />
          {acts.length ? Object.keys(days).sort().map((day) => (
            <View key={day} style={{ marginBottom: 8 }}>
              <Text style={{ fontWeight: '800', fontSize: 16, color: C.text, marginVertical: 8 }}>{fmtDate(day)}</Text>
              {days[day].map((a, i) => (
                <View key={a.id} style={{ flexDirection: 'row' }}>
                  <View style={{ width: 28, alignItems: 'center' }}>
                    <View style={{ width: 2, flex: 1, backgroundColor: C.line, marginTop: i === 0 ? 14 : 0 }} />
                    <View style={{ position: 'absolute', top: 14, width: 12, height: 12, borderRadius: 6, backgroundColor: a.done ? C.ok : C.red, borderWidth: 2, borderColor: C.bg }} />
                  </View>
                  <Card style={{ flex: 1, marginBottom: 10, padding: 12, opacity: a.done ? 0.65 : 1 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Pressable onPress={(e) => { s.save('activities', { id: a.id, done: !a.done }); if (!a.done) fx.burst(e.nativeEvent.pageX, e.nativeEvent.pageY, 'spark'); }} accessibilityLabel="Mark completed" hitSlop={8} style={{ marginRight: 10 }}>
                        <CheckBox on={a.done} /></Pressable>
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <Text style={{ color: C.red, fontWeight: '700', fontSize: 13 }}>{a.time || 'Any time'}</Text>
                        <Text style={{ fontSize: 16, fontWeight: '700', color: C.text, textDecorationLine: a.done ? 'line-through' : 'none' }}>{a.name}</Text>
                      </View>
                      <IconBtn icon="create-outline" label="Edit activity" onPress={() => setForm(a)} />
                      <IconBtn icon="trash-outline" color={C.red} label="Delete activity" onPress={() => confirm('Delete activity?', a.name, () => s.remove('activities', a.id))} />
                    </View>
                    {a.location ? <Text style={{ color: C.sub, marginTop: 4 }}>{a.location}</Text> : null}
                    {a.notes ? <Text style={{ color: C.text, marginTop: 4, lineHeight: 19 }}>{a.notes}</Text> : null}
                  </Card>
                </View>))}
            </View>)) : <Empty icon="list-outline" title="No activities yet" text="Add the first stop for this trip." action={<Btn label="Add activity" onPress={() => setForm({ date: trip.start })} />} />}
          <FormModal visible={!!form} title={form && form.id ? 'Edit activity' : 'New activity'} fields={fields} initial={form} validate={validate} onClose={() => setForm(null)}
            onSave={(v) => { s.save('activities', { ...(form.id ? { id: form.id, done: form.done } : { done: false }), tripId: trip.id, name: v.name.trim(), location: (v.location || '').trim(), date: v.date.trim(), time: (v.time || '').trim(), notes: (v.notes || '').trim() }); setForm(null); }} />
        </>)}
    </Screen>
  );
}

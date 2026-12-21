import React, { useState } from 'react';
import { View } from 'react-native';
import { Text } from '../components/Text';
import { useNavigation } from '@react-navigation/native';
import { Screen, Card, Btn, Chip, Empty, useLayout } from '../components/ui';
import TripModal from '../components/TripModal';
import Illustration from '../components/Illustration';
import { DEST_MAP } from '../data/destinations';
import { C, R } from '../constants/theme';
import { useStore } from '../hooks/useStore';
import { confirm, fmtDate, money, tripDays, tripStatus } from '../utils/helpers';

export default function TripsScreen() {
  const s = useStore(); const nav = useNavigation(); const L = useLayout();
  const [tab, setTab] = useState('upcoming'); const [open, setOpen] = useState(false); const [edit, setEdit] = useState(null);
  const list = s.trips.filter((t) => (tab === 'completed') === (tripStatus(t) === 'completed')).sort((a, b) => (tab === 'completed' ? b.start.localeCompare(a.start) : a.start.localeCompare(b.start)));
  const openNew = () => { setEdit(null); setOpen(true); };
  return (
    <Screen title="My Trips" sub="Plan, edit and review every trip." right={<Btn small icon="add" label="New" onPress={openNew} />}>
      <View style={{ flexDirection: 'row' }}>
        <Chip label="Upcoming" active={tab === 'upcoming'} onPress={() => setTab('upcoming')} />
        <Chip label="Completed" active={tab === 'completed'} onPress={() => setTab('completed')} />
      </View>
      {list.length ? list.map((t) => { const d = DEST_MAP[t.destId] || { name: 'Trip', art: 'wave', tint: C.bg }; const st = tripStatus(t);
        return (
          <Card key={t.id} style={{ marginBottom: 12, padding: 0, overflow: 'hidden' }}>
            <View style={{ flexDirection: L.wide ? 'row' : 'column' }}>
              <View style={{ backgroundColor: d.tint, alignItems: 'center', justifyContent: 'center', padding: 14 }}><Illustration art={d.art} size={L.wide ? 110 : 90} tint={d.tint} /></View>
              <View style={{ flex: 1, padding: 14 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text numberOfLines={2} style={{ flex: 1, minWidth: 0, fontSize: 20, fontWeight: '800', color: C.text, paddingRight: 8 }}>{d.name}</Text>
                  <View style={{ backgroundColor: st === 'completed' ? C.line : st === 'ongoing' ? C.gold : C.navy, borderRadius: R.s, paddingHorizontal: 8, paddingVertical: 3, flexShrink: 0 }}>
                    <Text style={{ fontSize: 12, fontWeight: '700', color: st === 'upcoming' ? C.white : C.navy }}>{st === 'ongoing' ? 'In progress' : st === 'completed' ? 'Completed' : 'Upcoming'}</Text></View>
                </View>
                <Text style={{ color: C.text, marginTop: 6 }}>{fmtDate(t.start)} to {fmtDate(t.end)}</Text>
                <Text style={{ color: C.sub, marginTop: 2 }}>{tripDays(t.start, t.end)} days, {t.travelers} traveler{t.travelers === 1 ? '' : 's'}</Text>
                <Text style={{ color: C.text, fontWeight: '700', marginTop: 2 }}>Budget {money(t.budget)}</Text>
                {t.desc ? <Text style={{ color: C.sub, marginTop: 6, lineHeight: 19 }}>{t.desc}</Text> : null}
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 }}>
                  <Btn small kind="dark" icon="list" label="Itinerary" onPress={() => nav.navigate('Itinerary', { tripId: t.id })} style={{ marginRight: 8, marginBottom: 8 }} />
                  <Btn small kind="ghost" icon="wallet" label="Budget" onPress={() => nav.navigate('Budget', { tripId: t.id })} style={{ marginRight: 8, marginBottom: 8 }} />
                  <Btn small kind="ghost" icon="create" label="Edit" onPress={() => { setEdit(t); setOpen(true); }} style={{ marginRight: 8, marginBottom: 8 }} />
                  <Btn small kind="danger" icon="trash" label="Delete" onPress={() => confirm('Delete trip?', 'Its itinerary and expenses will also be deleted.', () => s.remove('trips', t.id))} style={{ marginBottom: 8 }} />
                </View>
              </View>
            </View>
          </Card>); })
        : <Empty icon="briefcase-outline" title={tab === 'upcoming' ? 'No upcoming trips' : 'No completed trips yet'} text={tab === 'upcoming' ? 'Create a trip to start planning dates, budget and activities.' : 'Trips appear here after their return date.'} action={tab === 'upcoming' ? <Btn label="Create trip" onPress={openNew} /> : null} />}
      <TripModal visible={open} onClose={() => setOpen(false)} trip={edit} />
    </Screen>
  );
}

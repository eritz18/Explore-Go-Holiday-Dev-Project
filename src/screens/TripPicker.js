import React from 'react';
import { View, ScrollView } from 'react-native';
import { Chip } from '../components/ui';
import { DEST_MAP } from '../data/destinations';
export default function TripPicker({ trips, value, onChange }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 8 }}>
      {trips.map((t) => <Chip key={t.id} label={`${(DEST_MAP[t.destId] || {}).name || 'Trip'} ${t.start.slice(0, 4)}`} active={value === t.id} onPress={() => onChange(t.id)} />)}
    </ScrollView>
  );
}

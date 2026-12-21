import React, { useState } from 'react';
import { View } from 'react-native';
import { Text } from '../components/Text';
import { Screen, Card, Btn, FormModal } from '../components/ui';
import { C } from '../constants/theme';
import { useStore } from '../hooks/useStore';
import { confirm } from '../utils/helpers';

export default function SettingsScreen() {
  const s = useStore(); const [open, setOpen] = useState(false);
  return (
    <Screen back title="Settings">
      <Card style={{ marginBottom: 12 }}><Text style={{ color: C.sub }}>Display name</Text><Text style={{ fontSize: 18, fontWeight: '700', color: C.text, marginVertical: 6 }}>{s.name}</Text><Btn small kind="ghost" icon="create" label="Change name" onPress={() => setOpen(true)} style={{ alignSelf: 'flex-start' }} /></Card>
      <Card style={{ marginBottom: 12 }}><Text style={{ color: C.sub }}>Currency</Text><Text style={{ fontSize: 18, fontWeight: '700', color: C.text, marginTop: 6 }}>Philippine Peso</Text></Card>
      <Card>
        <Text style={{ color: C.sub, marginBottom: 10, lineHeight: 20 }}>All data is stored on this device only.</Text>
        <Btn kind="ghost" icon="refresh" label="Restore sample data" onPress={() => confirm('Restore sample data?', 'Your current data will be replaced.', () => s.reset(false), 'Restore')} style={{ marginBottom: 10 }} />
        <Btn kind="danger" icon="trash" label="Clear all data" onPress={() => confirm('Clear all data?', 'Trips, expenses, checklist and wishlist will be removed.', () => s.reset(true), 'Clear')} />
      </Card>
      <FormModal visible={open} title="Display name" fields={[{ key: 'name', label: 'Name', req: true }]} initial={{ name: s.name }} onClose={() => setOpen(false)} onSave={(v) => { s.setName(v.name.trim()); setOpen(false); }} />
    </Screen>
  );
}

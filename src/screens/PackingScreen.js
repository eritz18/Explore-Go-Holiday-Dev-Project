import React, { useState } from 'react';
import { View, Pressable } from 'react-native';
import { Text } from '../components/Text';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Card, Btn, Bar, FormModal, IconBtn, H2, CheckBox } from '../components/ui';
import { useFX } from '../components/Effects';
import { C, PACK_CATS } from '../constants/theme';
import { useStore } from '../hooks/useStore';
import { confirm, packPct } from '../utils/helpers';

export default function PackingScreen() {
  const s = useStore(); const fx = useFX(); const toggle = (e, i) => { const next = !i.done; s.save('packing', { id: i.id, done: next }); if (next) { if (s.packing.every((x) => x.done || x.id === i.id)) fx.celebrate(); else fx.burst(e.nativeEvent.pageX, e.nativeEvent.pageY, 'spark'); } };
  const [form, setForm] = useState(null); const pct = packPct(s.packing); const done = s.packing.filter((i) => i.done).length;
  const fields = [{ key: 'name', label: 'Item', req: true }, { key: 'cat', label: 'Category', type: 'chips', req: true, options: PACK_CATS.map((c) => ({ value: c, label: c })) }];
  return (
    <Screen back title="Packing Checklist" right={<Btn small icon="add" label="Item" onPress={() => setForm({ cat: PACK_CATS[0] })} />}>
      <Card dark style={{ padding: 18 }}>
        <Text style={{ color: C.cream, opacity: 0.8 }}>Packed so far</Text>
        <Text style={{ color: C.gold, fontSize: 34, fontWeight: '800', letterSpacing: -1 }}>{pct}%</Text>
        <Bar pct={pct} color={C.gold} track="rgba(255,255,255,0.18)" h={10} />
        <Text style={{ color: C.cream, marginTop: 8 }}>{done} of {s.packing.length} items checked</Text>
      </Card>
      {PACK_CATS.map((c) => { const items = s.packing.filter((i) => i.cat === c); return (
        <View key={c}>
          <H2>{c}</H2>
          {items.length ? <Card style={{ padding: 4 }}>{items.map((i, k) => (
            <View key={i.id} style={{ flexDirection: 'row', alignItems: 'center', borderBottomWidth: k < items.length - 1 ? 1 : 0, borderColor: C.line }}>
              <Pressable onPress={(e) => toggle(e, i)} accessibilityLabel={`Toggle ${i.name}`} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', padding: 12 }}>
                <CheckBox on={i.done} />
                <Text style={{ flex: 1, minWidth: 0, marginLeft: 12, color: C.text, fontSize: 15, textDecorationLine: i.done ? 'line-through' : 'none', opacity: i.done ? 0.6 : 1 }}>{i.name}</Text>
              </Pressable>
              <IconBtn icon="create-outline" label="Edit item" onPress={() => setForm(i)} />
              <IconBtn icon="trash-outline" color={C.red} label="Delete item" onPress={() => confirm('Delete item?', i.name, () => s.remove('packing', i.id))} />
            </View>))}</Card> : <Text style={{ color: C.sub }}>Nothing here yet.</Text>}
        </View>); })}
      <FormModal visible={!!form} title={form && form.id ? 'Edit item' : 'New item'} fields={fields} initial={form} onClose={() => setForm(null)}
        onSave={(v) => { s.save('packing', { ...(form.id ? { id: form.id, done: form.done } : { done: false }), name: v.name.trim(), cat: v.cat }); setForm(null); }} />
    </Screen>
  );
}

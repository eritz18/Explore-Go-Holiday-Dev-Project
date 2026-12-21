import React from 'react';
import { View, Pressable } from 'react-native';
import { Text } from '../components/Text';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Card, Tap } from '../components/ui';
import { C } from '../constants/theme';
import { useStore } from '../hooks/useStore';

const ITEMS = [['wallet', 'Travel Budget', 'Budget'], ['list', 'Itinerary', 'Itinerary'], ['checkbox', 'Packing Checklist', 'Packing'], ['stats-chart', 'Travel Statistics', 'Stats'], ['sparkles', 'New Year Celebration', 'Celebration'], ['settings', 'Settings', 'Settings']];
export default function MoreScreen() {
  const nav = useNavigation(); const s = useStore();
  return (
    <Screen title="More">
      <Card dark style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
        <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: C.gold, alignItems: 'center', justifyContent: 'center' }}><Ionicons name="person" size={26} color={C.navy} /></View>
        <View style={{ paddingLeft: 14, flex: 1, minWidth: 0 }}><Text numberOfLines={2} style={{ color: C.white, fontSize: 20, fontWeight: '800' }}>{s.name}</Text><Text style={{ color: C.cream, opacity: 0.8 }}>{s.stats.trips} trips, {s.stats.saved} saved</Text></View>
      </Card>
      <Card style={{ padding: 4 }}>{ITEMS.map(([icon, label, to], i) => (
        <Tap key={to} onPress={() => nav.navigate(to)} level="spark" scaleTo={0.98} accessibilityRole="button" style={{ flexDirection: 'row', alignItems: 'center', padding: 14, borderBottomWidth: i < ITEMS.length - 1 ? 1 : 0, borderColor: C.line }}>
          <Ionicons name={icon} size={22} color={C.red} /><Text style={{ flex: 1, minWidth: 0, marginLeft: 14, fontSize: 16, fontWeight: '600', color: C.text }}>{label}</Text><Ionicons name="chevron-forward" size={18} color={C.sub} />
        </Tap>))}</Card>
    </Screen>
  );
}

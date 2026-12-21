import React, { useState } from 'react';
import { View, Pressable } from 'react-native';
import { Text } from '../components/Text';
import Animated, { useSharedValue, useAnimatedScrollHandler, useAnimatedStyle, interpolate, Extrapolation } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { DEST_MAP } from '../data/destinations';
import Illustration from '../components/Illustration';
import TripModal from '../components/TripModal';
import { Btn, Card, H2, Empty, useLayout } from '../components/ui';
import { C, R } from '../constants/theme';
import { useStore } from '../hooks/useStore';
import { money } from '../utils/helpers';

const Fact = ({ icon, label, value }) => (
  <Card style={{ flex: 1, minWidth: 140, margin: 4, padding: 14 }}>
    <Ionicons name={icon} size={20} color={C.red} />
    <Text style={{ color: C.sub, fontSize: 12, marginTop: 8 }}>{label}</Text>
    <Text style={{ color: C.text, fontWeight: '700', marginTop: 2, lineHeight: 20 }}>{value}</Text>
  </Card>
);
const List = ({ items, icon }) => (
  <View>{(items || []).map((t, i) => (
    <View key={i} style={{ flexDirection: 'row', paddingVertical: 8, borderBottomWidth: i < items.length - 1 ? 1 : 0, borderColor: C.line }}>
      <Ionicons name={icon} size={18} color={C.red} style={{ marginTop: 1, marginRight: 10 }} /><Text style={{ flex: 1, color: C.text, lineHeight: 21 }}>{t}</Text>
    </View>))}</View>
);
export default function DetailsScreen({ route }) {
  const d = DEST_MAP[route.params?.id]; const nav = useNavigation(); const L = useLayout(); const s = useStore(); const [open, setOpen] = useState(false);
  const y = useSharedValue(0); const onScroll = useAnimatedScrollHandler((e) => { y.value = e.contentOffset.y; });
  const hh = Math.max(190, Math.min(L.height * 0.4, 280)) + L.ins.top;
  const hs = useAnimatedStyle(() => ({ transform: [{ translateY: y.value * 0.5 }, { scale: interpolate(y.value, [-120, 0, 200], [1.25, 1, 0.9], Extrapolation.CLAMP) }], opacity: interpolate(y.value, [0, hh], [1, 0.3], Extrapolation.CLAMP) }));
  if (!d) return <View style={{ flex: 1, backgroundColor: C.bg, padding: 24, paddingTop: L.ins.top + 24 }}><Empty icon="alert-circle-outline" title="Destination not found" action={<Btn label="Go back" onPress={() => nav.goBack()} />} /></View>;
  const on = s.wishlist.includes(d.id);
  return (
    <View style={{ flex: 1, backgroundColor: d.tint }}>
      <Animated.View style={[{ position: 'absolute', top: 0, left: 0, right: 0, height: hh, alignItems: 'center', justifyContent: 'center', paddingTop: L.ins.top }, hs]}>
        <Illustration art={d.art} size={hh * 0.62} tint={d.tint} />
      </Animated.View>
      <Animated.ScrollView onScroll={onScroll} scrollEventThrottle={16} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: hh - 20 }}>
        <View style={{ backgroundColor: C.bg, borderTopLeftRadius: R.l, borderTopRightRadius: R.l, minHeight: L.height, alignItems: 'center', paddingBottom: 40 + L.ins.bottom, paddingHorizontal: L.ins.left + L.pad }}>
          <View style={{ width: L.cw, paddingTop: 20 }}>
            <Text style={{ fontSize: L.f(32), lineHeight: L.f(38), fontWeight: '800', letterSpacing: -1, color: C.text }}>{d.name}</Text>
            <Text style={{ color: C.sub, marginTop: 2 }}>{d.loc}, {d.country}</Text>
            <Text style={{ color: C.text, lineHeight: 23, marginTop: 14, fontSize: 15 }}>{d.desc}</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 14, marginHorizontal: -4 }}>
              <Fact icon="sunny" label="Best time to visit" value={d.best} />
              <Fact icon="wallet" label="Sample budget per person" value={money(d.budget)} />
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 }}>
              <Btn icon={on ? 'heart' : 'heart-outline'} kind={on ? 'danger' : 'ghost'} label={on ? 'In wishlist' : 'Add to Wishlist'} fx={on ? 'none' : 'burst'} onPress={() => s.toggleWish(d.id)} style={{ marginRight: 10, marginBottom: 10 }} />
              <Btn icon="add" label="Add to My Trips" onPress={() => setOpen(true)} style={{ marginBottom: 10 }} />
            </View>
            <H2>Popular attractions</H2><Card><List items={d.attractions} icon="location" /></Card>
            <H2>Suggested activities</H2><Card><List items={d.activities} icon="flag" /></Card>
            <H2>Travel tips</H2><Card><List items={d.tips} icon="information-circle" /></Card>
          </View>
        </View>
      </Animated.ScrollView>
      <Pressable onPress={() => nav.goBack()} accessibilityLabel="Go back" style={{ position: 'absolute', top: L.ins.top + 8, left: L.ins.left + 12, width: 42, height: 42, borderRadius: 21, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name="arrow-back" size={22} color={C.text} />
      </Pressable>
      <TripModal visible={open} onClose={() => setOpen(false)} destId={d.id} onSaved={() => nav.navigate('Tabs', { screen: 'My Trips' })} />
    </View>
  );
}

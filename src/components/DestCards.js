import React from 'react';
import { View } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSequence, withSpring } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Pressable } from 'react-native';
import { C, R } from '../constants/theme';
import { money } from '../utils/helpers';
import { useStore } from '../hooks/useStore';
import Illustration from './Illustration';
import { Tap, useLayout } from './ui';
import { Text } from './Text';
import { useFX } from './Effects';

const Heart = ({ id, style }) => {
  const s = useStore(); const fx = useFX(); const on = s.wishlist.includes(id); const sc = useSharedValue(1);
  const st = useAnimatedStyle(() => ({ transform: [{ scale: sc.value }] }));
  const press = (e) => {
    if (!on) { fx.burst(e.nativeEvent.pageX, e.nativeEvent.pageY, 'burst'); sc.value = withSequence(withSpring(1.45, { damping: 5, stiffness: 300 }), withSpring(1, { damping: 8 })); }
    s.toggleWish(id);
  };
  return (
    <Pressable onPress={press} hitSlop={8} accessibilityLabel={on ? 'Remove from wishlist' : 'Add to wishlist'}
      style={[{ width: 36, height: 36, borderRadius: 18, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center', flexShrink: 0 }, style]}>
      <Animated.View style={st}><Ionicons name={on ? 'heart' : 'heart-outline'} size={18} color={on ? C.red : C.sub} /></Animated.View>
    </Pressable>
  );
};
const useGo = (d) => { const nav = useNavigation(); return () => nav.navigate('Details', { id: d.id }); };

export function CompactCard({ d }) {
  const L = useLayout(); const go = useGo(d);
  return (
    <Tap onPress={go} level="spark" style={{ backgroundColor: C.white, borderRadius: R.l, borderWidth: 1, borderColor: C.line, overflow: 'hidden' }}>
      <View style={{ backgroundColor: d.tint, alignItems: 'center', paddingVertical: 14 }}>
        <Illustration art={d.art} size={Math.max(56, Math.min(L.colW * 0.5, 110))} tint={d.tint} />
        <Heart id={d.id} style={{ position: 'absolute', top: 8, right: 8 }} />
      </View>
      <View style={{ padding: 12 }}>
        <Text numberOfLines={1} style={{ fontSize: 16, fontWeight: '700', color: C.text }}>{d.name}</Text>
        <Text numberOfLines={1} style={{ color: C.sub, fontSize: 13, marginTop: 2 }}>{d.country}</Text>
        <Text numberOfLines={1} style={{ color: C.text, fontSize: 13, fontWeight: '600', marginTop: 8 }}>From {money(d.budget)}</Text>
      </View>
    </Tap>
  );
}
export function RowCard({ d }) {
  const go = useGo(d);
  return (
    <Tap onPress={go} level="spark" style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.white, borderRadius: R.l, borderWidth: 1, borderColor: C.line, padding: 10 }}>
      <View style={{ backgroundColor: d.tint, borderRadius: R.m, padding: 6, flexShrink: 0 }}><Illustration art={d.art} size={60} tint={d.tint} /></View>
      <View style={{ flex: 1, minWidth: 0, paddingHorizontal: 12 }}>
        <Text numberOfLines={1} style={{ fontSize: 16, fontWeight: '700', color: C.text }}>{d.name}</Text>
        <Text numberOfLines={2} style={{ color: C.sub, fontSize: 13, marginTop: 2 }}>{d.loc}</Text>
        <Text numberOfLines={1} style={{ color: C.text, fontSize: 13, fontWeight: '600', marginTop: 4 }}>From {money(d.budget)}</Text>
      </View>
      <Heart id={d.id} style={{ borderWidth: 1, borderColor: C.line }} />
    </Tap>
  );
}
export function FeaturedCard({ d }) {
  const L = useLayout(); const go = useGo(d);
  return (
    <Tap onPress={go} level="spark" style={{ backgroundColor: d.tint, borderRadius: R.l, padding: 16, flexDirection: L.wide || L.land ? 'row' : 'column', alignItems: L.wide || L.land ? 'center' : 'stretch', borderWidth: 1, borderColor: C.line }}>
      <View style={{ alignItems: 'center', paddingVertical: 6 }}><Illustration art={d.art} size={Math.max(90, Math.min(L.cw * 0.45, 160))} tint={d.tint} /></View>
      <View style={{ flex: L.wide || L.land ? 1 : 0, minWidth: 0, paddingLeft: L.wide || L.land ? 20 : 0, marginTop: L.wide || L.land ? 0 : 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{ flex: 1, minWidth: 0, fontSize: 24, lineHeight: 30, fontWeight: '800', letterSpacing: -0.5, color: C.navy }}>{d.name}</Text>
          <Heart id={d.id} />
        </View>
        <Text style={{ color: C.sub, marginTop: 2 }}>{d.loc}, {d.country}</Text>
        <Text style={{ color: C.text, lineHeight: 21, marginTop: 8 }} numberOfLines={3}>{d.desc}</Text>
        <Text style={{ color: C.navy, fontWeight: '700', marginTop: 10 }}>Sample budget {money(d.budget)}</Text>
      </View>
    </Tap>
  );
}

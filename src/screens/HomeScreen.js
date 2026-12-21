import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, ScrollView } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withRepeat, Easing } from 'react-native-reanimated';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Pressable } from 'react-native';
import { Screen, Card, H2, Btn, SearchBox, Empty, Tap, useLayout } from '../components/ui';
import { CompactCard, FeaturedCard, RowCard } from '../components/DestCards';
import Illustration from '../components/Illustration';
import { Ambient, GlowRing, useFX } from '../components/Effects';
import { Text } from '../components/Text';
import { DESTINATIONS, DEST_MAP } from '../data/destinations';
import { C, R } from '../constants/theme';
import { useStore } from '../hooks/useStore';
import useCountdown from '../hooks/useCountdown';
import { fmtDate, money, tripDays, tripStatus } from '../utils/helpers';

function Unit({ n, l, fs }) {
  const v = useSharedValue(1); const prev = useRef(n);
  useEffect(() => { if (prev.current !== n) { prev.current = n; v.value = 0; v.value = withTiming(1, { duration: 260 }); } }, [n]);
  const st = useAnimatedStyle(() => ({ opacity: 0.35 + 0.65 * v.value, transform: [{ translateY: (1 - v.value) * -8 }] }));
  return (
    <View style={{ flex: 1, minWidth: 0, alignItems: 'center' }}>
      <Animated.View style={st}>
        <Text allowFontScaling={false} numberOfLines={1} style={{ fontSize: fs, lineHeight: fs * 1.2, fontWeight: '800', color: C.gold, textAlign: 'center', includeFontPadding: false, fontVariant: ['tabular-nums'], textShadowColor: 'rgba(255,209,102,0.55)', textShadowRadius: 10 }}>{String(n).padStart(2, '0')}</Text>
      </Animated.View>
      <Text allowFontScaling={false} numberOfLines={1} style={{ fontSize: 12, color: C.cream, opacity: 0.85, marginTop: 2 }}>{l}</Text>
    </View>
  );
}
function CountdownCard({ cd, onPlay }) {
  const [box, setBox] = useState({ w: 0, h: 0 }); const focused = useIsFocused(); const { reduce } = useFX(); const active = focused && !reduce;

  const fs = Math.max(22, Math.min(44, ((box.w - 36) / 4 - 6) / 1.95));
  return (
    <View>
      <GlowRing active={active} radius={R.l} />
      <Card dark style={{ padding: 18, overflow: 'hidden' }} onLayout={(e) => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
        <Ambient w={box.w} h={box.h} active={active} />
        <Text style={{ color: C.cream, fontSize: 15, fontWeight: '600' }}>{cd.done ? 'It is 2027' : 'New Year 2027 begins in'}</Text>
        {cd.done ? <Text style={{ color: C.gold, fontSize: 28, lineHeight: 34, fontWeight: '800', marginVertical: 14 }}>Happy New Year</Text> : (
          <View style={{ flexDirection: 'row', marginVertical: 14 }}><Unit n={cd.d} l="days" fs={fs} /><Unit n={cd.h} l="hours" fs={fs} /><Unit n={cd.m} l="min" fs={fs} /><Unit n={cd.s} l="sec" fs={fs} /></View>
        )}
        <Btn kind="gold" icon="sparkles" label="Play celebration" onPress={onPlay} fx="burst" />
      </Card>
    </View>
  );
}
function Float({ children, style, delay = 0 }) {
  const v = useSharedValue(0); const { reduce } = useFX();
  useEffect(() => { if (!reduce) v.value = withRepeat(withTiming(1, { duration: 2200 + delay, easing: Easing.inOut(Easing.sin) }), -1, true); }, [reduce]);
  const st = useAnimatedStyle(() => ({ transform: [{ translateY: -6 * v.value }, { rotate: `${(v.value - 0.5) * 12}deg` }] }));
  return <Animated.View pointerEvents="none" style={[style, st]}>{children}</Animated.View>;
}
const Quick = ({ icon, label, to, bg, fg = C.text, nav }) => (
  <Tap onPress={() => nav.navigate(to)} level="spark" accessibilityLabel={label} style={{ backgroundColor: bg, borderRadius: R.l, padding: 14, minHeight: 92, justifyContent: 'space-between', borderWidth: bg === C.white ? 1 : 0, borderColor: C.line }}>
    <Ionicons name={icon} size={24} color={fg} />
    <Text numberOfLines={1} style={{ color: fg, fontWeight: '700', fontSize: 15 }}>{label}</Text>
  </Tap>
);

export default function HomeScreen() {
  const nav = useNavigation(); const L = useLayout(); const s = useStore(); const cd = useCountdown(); const [q, setQ] = useState('');
  const scrollY = useSharedValue(0);
  const headSt = useAnimatedStyle(() => ({ transform: [{ translateY: Math.min(scrollY.value, 400) * 0.12 }] }));
  const hr = new Date().getHours(), greet = hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening';
  const results = useMemo(() => { const t = q.trim().toLowerCase(); return t ? DESTINATIONS.filter((d) => `${d.name} ${d.country} ${d.loc} ${d.desc}`.toLowerCase().includes(t)) : []; }, [q]);
  const next = s.trips.filter((t) => tripStatus(t) !== 'completed').sort((a, b) => a.start.localeCompare(b.start))[0];
  const wish = s.wishlist.map((id) => DEST_MAP[id]).filter(Boolean).slice(0, 3);
  const st = s.stats, nd = next && DEST_MAP[next.destId];
  const qw = L.cols === 1 ? '100%' : L.wide ? '25%' : '50%';
  const wideRow = L.wide || (L.land && L.cw > 560);
  return (
    <Screen scrollY={scrollY}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View style={{ flex: 1, minWidth: 0, paddingRight: 12 }}>
          <Text numberOfLines={1} style={{ fontSize: 15, fontWeight: '800', letterSpacing: 1.5, color: C.red }}>EXPLORE GO</Text>
          <Text numberOfLines={2} style={{ color: C.sub, marginTop: 2, lineHeight: 20 }}>{greet}, {s.name}</Text>
        </View>
        <Pressable onPress={() => nav.navigate('More')} accessibilityLabel="Profile and more" style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: C.navy, alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Ionicons name="person" size={20} color={C.gold} />
        </Pressable>
      </View>
      <Animated.View style={[{ marginTop: 22, marginBottom: 16, justifyContent: 'center' }, headSt]}>
        <Text style={{ fontSize: Math.min(L.f(40), 48), lineHeight: Math.min(L.f(40), 48) * 1.12, fontWeight: '800', letterSpacing: -1.5, color: C.text, paddingRight: L.cw > 300 ? 64 : 0 }}>Where to{'\n'}in 2027?</Text>
        {L.cw > 300 ? <Float style={{ position: 'absolute', right: 8, top: 0 }}><Ionicons name="sparkles" size={30} color={C.warm} /></Float> : null}
        {L.cw > 300 ? <Float delay={500} style={{ position: 'absolute', right: 34, bottom: 4 }}><Ionicons name="star" size={14} color={C.gold} /></Float> : null}
      </Animated.View>
      <SearchBox value={q} onChange={setQ} />
      {q.trim() ? (
        <View>{results.length ? results.map((d) => <View key={d.id} style={{ marginBottom: 10 }}><RowCard d={d} /></View>) : <Empty icon="search" title="No matches" text="Try a city, country or island name." />}</View>
      ) : (
        <>
          <View style={{ flexDirection: wideRow ? 'row' : 'column', marginTop: 4 }}>
            <View style={{ flex: wideRow ? 1 : 0, marginRight: wideRow ? 12 : 0, marginBottom: wideRow ? 0 : 12 }}><CountdownCard cd={cd} onPlay={() => nav.navigate('Celebration')} /></View>
            <View style={{ flex: wideRow ? 1 : 0 }}><FeaturedCard d={DEST_MAP.palawan} /></View>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6, marginTop: 12 }}>
            {[['calendar', 'My Trips', 'My Trips', C.red, C.white], ['wallet', 'Budget', 'Budget', C.white, C.text], ['list', 'Itinerary', 'Itinerary', C.white, C.text], ['checkbox', 'Packing', 'Packing', C.gold, C.navy]].map(([icon, label, to, bg, fg]) => (
              <View key={to} style={{ width: qw, padding: 6 }}><Quick nav={nav} icon={icon} label={label} to={to} bg={bg} fg={fg} /></View>
            ))}
          </View>
          <H2 right={<Btn small kind="ghost" label="See all" onPress={() => nav.navigate('Explore')} />}>Popular destinations</H2>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -2 }}>
            {['boracay', 'tokyo', 'paris', 'bali', 'siargao', 'switzerland'].map((id) => <View key={id} style={{ width: Math.max(140, Math.min(L.cw * 0.5, 190)), marginRight: 12 }}><CompactCard d={DEST_MAP[id]} /></View>)}
          </ScrollView>
          <H2>Upcoming trip</H2>
          {next ? (
            <Card onPress={() => nav.navigate('My Trips')} style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ backgroundColor: nd?.tint, borderRadius: R.m, padding: 6, flexShrink: 0 }}><Illustration art={nd?.art} size={60} tint={nd?.tint} /></View>
              <View style={{ flex: 1, minWidth: 0, paddingLeft: 14 }}>
                <Text numberOfLines={1} style={{ fontSize: 18, fontWeight: '700', color: C.text }}>{nd?.name || 'Trip'}</Text>
                <Text style={{ color: C.sub, marginTop: 2, lineHeight: 19 }}>{fmtDate(next.start)} to {fmtDate(next.end)}</Text>
                <Text style={{ color: C.text, fontWeight: '600', marginTop: 4 }}>{tripDays(next.start, next.end)} days, {money(next.budget)}</Text>
              </View>
            </Card>
          ) : <Empty icon="calendar-outline" title="No upcoming trips" text="Plan your first trip of 2027." action={<Btn label="Create trip" onPress={() => nav.navigate('My Trips')} />} />}
          <H2 right={<Btn small kind="ghost" label="Wishlist" onPress={() => nav.navigate('Wishlist')} />}>Saved for later</H2>
          {wish.length ? wish.map((d) => <View key={d.id} style={{ marginBottom: 10 }}><RowCard d={d} /></View>) : <Empty icon="heart-outline" title="Nothing saved yet" text="Tap the heart on any destination." />}
          <H2 right={<Btn small kind="ghost" label="Details" onPress={() => nav.navigate('Stats')} />}>Your travel year</H2>
          <View style={{ flexDirection: 'row' }}>
            {[[st.trips, 'Trips'], [st.saved, 'Saved'], [`${st.pack}%`, 'Packed']].map(([n, l], i) => (
              <Card key={l} style={{ flex: 1, minWidth: 0, marginRight: i < 2 ? 10 : 0, padding: 14 }}>
                <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6} style={{ fontSize: L.f(28), fontWeight: '800', color: C.text, letterSpacing: -1 }}>{n}</Text>
                <Text numberOfLines={1} style={{ color: C.sub, fontSize: 13 }}>{l}</Text>
              </Card>
            ))}
          </View>
        </>
      )}
    </Screen>
  );
}

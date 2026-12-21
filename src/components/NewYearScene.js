import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay, withRepeat, Easing, cancelAnimation, interpolate, Extrapolation } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../constants/theme';
import { Fireworks, Dust, Confetti, useReduceMotion } from './Effects';

export default function NewYearScene({ playKey, skipKey }) {
  const { width, height } = useWindowDimensions(); const ins = useSafeAreaInsets(); const reduce = useReduceMotion();

  const cw = Math.min(width * 0.2, height * 0.17), fs = cw * 1.5, rowW = cw * 4;
  const gf = Math.min(fs * 0.35, (width * 0.9) / 9.5), gw = gf * 9.5;
  const rowLeft = (width - rowW) / 2;
  const rowTop = Math.min(Math.max(height * 0.58 - fs * 0.5, ins.top + 64 + gf * 2), height - ins.bottom - fs * 1.2 - 12);
  const bw = cw * 0.72, bh = bw * 1.2, L = cw * 0.7;
  const a = useSharedValue(0), s7 = useSharedValue(0), bal = useSharedValue(0), str = useSharedValue(0), ring = useSharedValue(0), lift = useSharedValue(0), sway = useSharedValue(0), wr = useSharedValue(0);
  const [fw, setFw] = useState(false); const [dust, setDust] = useState(false); const timers = useRef([]);
  const all = [a, s7, bal, str, ring, lift, sway, wr];
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; all.forEach(cancelAnimation); };
  const at = (ms, fn) => timers.current.push(setTimeout(fn, ms));
  const finish = (fx = true) => { clear(); [a, s7, bal, str, ring, lift, wr].forEach((v) => { v.value = 1; }); sway.value = 0; setDust(fx); setFw(fx); };
  const play = () => {
    if (reduce) { finish(false); return; }
    clear(); all.forEach((v) => { v.value = 0; }); setFw(false); setDust(false);
    const e = Easing.inOut(Easing.cubic);
    a.value = withDelay(300, withTiming(1, { duration: 2600, easing: Easing.out(Easing.cubic) }));
    s7.value = withDelay(3300, withTiming(1, { duration: 900, easing: e }));
    bal.value = withDelay(4600, withTiming(1, { duration: 900, easing: Easing.out(Easing.back(1.4)) }));
    str.value = withDelay(5400, withTiming(1, { duration: 700, easing: e }));
    ring.value = withDelay(6000, withTiming(1, { duration: 500, easing: e }));
    lift.value = withDelay(6700, withTiming(1, { duration: 3800, easing: e }));
    sway.value = withDelay(6700, withRepeat(withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.sin) }), -1, true));
    wr.value = withDelay(9400, withTiming(1, { duration: 1900, easing: Easing.inOut(Easing.quad) }));
    at(4300, () => setDust(true)); at(10400, () => setFw(true));
  };
  useEffect(() => { play(); return clear; }, [playKey, reduce]);
  useEffect(() => { if (skipKey) finish(!reduce); }, [skipKey]);

  const stars = useMemo(() => Array.from({ length: 36 }, () => ({ x: Math.random() * width, y: Math.random() * height, s: Math.random() * 1.6 + 0.6, o: Math.random() * 0.5 + 0.2 })), [width, height]);
  const digit = (i) => useAnimatedStyle(() => { const o = interpolate(a.value, [i * 0.14, i * 0.14 + 0.5], [0, 1], Extrapolation.CLAMP); return { opacity: o, transform: [{ translateY: (1 - o) * 18 }] }; });
  const d0 = digit(0), d1 = digit(1), d2 = digit(2), d3 = digit(3);
  const sevenSt = useAnimatedStyle(() => ({ opacity: s7.value, transform: [{ translateX: cw * (1 - interpolate(lift.value, [0.25, 0.7], [0, 1], Extrapolation.CLAMP)) }, { translateY: (1 - s7.value) * 14 }] }));
  const carrier = useAnimatedStyle(() => ({ opacity: interpolate(lift.value, [0.78, 1], [1, 0], Extrapolation.CLAMP), transform: [{ translateY: -lift.value * height * 0.95 }, { translateX: (sway.value - 0.5) * 12 * Math.min(1, lift.value * 6) }, { rotate: `${(sway.value - 0.5) * 4 * Math.min(1, lift.value * 6)}deg` }] }));
  const balSt = useAnimatedStyle(() => ({ opacity: bal.value, transform: [{ scale: bal.value }, { translateY: (1 - bal.value) * 20 }] }));
  const strSt = useAnimatedStyle(() => ({ height: str.value * L }));
  const ringSt = useAnimatedStyle(() => ({ opacity: ring.value, transform: [{ scaleX: ring.value }] }));
  const greetSt = useAnimatedStyle(() => ({ width: wr.value * gw, opacity: wr.value > 0 ? 1 : 0 }));
  const digitStyle = { position: 'absolute', top: 0, width: cw, height: fs * 1.2, alignItems: 'center' };
  const T = { fontSize: fs, lineHeight: fs * 1.2, fontWeight: '800', color: C.gold, textAlign: 'center', width: cw * 1.4, includeFontPadding: false };
  const digitTop = bh + L - fs * 0.2;

  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: C.navy, overflow: 'hidden' }]} accessible accessibilityLabel="Animated New Year scene: 2026 becomes 2027. Happy New Year.">
      {stars.map((t, i) => <View key={i} style={{ position: 'absolute', left: t.x, top: t.y, width: t.s, height: t.s, borderRadius: t.s, backgroundColor: C.cream, opacity: t.o }} />)}
      <Fireworks on={fw} w={width} h={height} />
      {Array.from({ length: 10 }, (_, i) => <Dust key={i} i={i} w={width} h={height} run={dust} />)}
      <View style={{ position: 'absolute', left: rowLeft, top: rowTop, width: rowW, height: fs * 1.2 }}>
        {[d0, d1, d2].map((st, i) => <Animated.View key={i} style={[digitStyle, { left: i * cw }, st]}><Text allowFontScaling={false} style={T}>{['2', '0', '2'][i]}</Text></Animated.View>)}
        <Animated.View style={[digitStyle, { left: 3 * cw }, sevenSt]}><Text allowFontScaling={false} style={T}>7</Text></Animated.View>
      </View>
      <Animated.View pointerEvents="none" style={[{ position: 'absolute', left: rowLeft + 3 * cw, top: rowTop - digitTop, width: cw, height: digitTop + fs * 1.2 }, carrier]}>
        <Animated.View style={[{ position: 'absolute', top: 0, left: (cw - bw) / 2, width: bw, height: bh, borderRadius: bw / 2, backgroundColor: C.red }, balSt]}>
          <View style={{ marginLeft: bw * 0.2, marginTop: bh * 0.14, width: bw * 0.16, height: bh * 0.28, borderRadius: bw * 0.1, backgroundColor: 'rgba(255,255,255,0.35)' }} />
          <View style={{ position: 'absolute', bottom: -6, left: bw / 2 - 6, width: 0, height: 0, borderLeftWidth: 6, borderRightWidth: 6, borderBottomWidth: 8, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: C.deep }} />
        </Animated.View>
        <Animated.View style={[{ position: 'absolute', top: bh, left: cw / 2 - 0.75, width: 1.5, backgroundColor: C.cream }, strSt]} />
        <Animated.View style={[{ position: 'absolute', top: bh + L - 5, left: cw / 2 - cw * 0.3, width: cw * 0.6, height: 11, borderRadius: 6, borderWidth: 1.5, borderColor: C.cream }, ringSt]} />
        <Animated.View style={[digitStyle, { top: digitTop }, d3]}><Text allowFontScaling={false} style={T}>6</Text></Animated.View>
      </Animated.View>
      <View style={{ position: 'absolute', left: (width - gw) / 2, top: rowTop - gf * 2, height: gf * 2 }}>
        <Animated.View style={[{ height: gf * 2, overflow: 'hidden', justifyContent: 'center' }, greetSt]}>
          <Text allowFontScaling={false} numberOfLines={1} ellipsizeMode="clip" style={{ width: gw, textAlign: 'center', fontSize: gf, lineHeight: gf * 1.5, fontStyle: 'italic', fontFamily: 'serif', color: C.cream, textShadowColor: C.warm, textShadowRadius: 8 }}>Happy New Year</Text>
        </Animated.View>
      </View>
      {fw ? Array.from({ length: 10 }, (_, i) => <Confetti key={i} i={i} w={width} h={height} />) : null}
    </View>
  );
}
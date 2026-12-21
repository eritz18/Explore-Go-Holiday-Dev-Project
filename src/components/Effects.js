import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { View, AccessibilityInfo, StyleSheet, useWindowDimensions } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay, withRepeat, Easing, cancelAnimation, interpolate } from 'react-native-reanimated';
import { C } from '../constants/theme';

export function useReduceMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    let on = true;
    AccessibilityInfo.isReduceMotionEnabled().then((v) => on && setR(!!v)).catch(() => {});
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setR);
    return () => { on = false; sub.remove(); };
  }, []);
  return r;
}

const FW = [C.gold, C.cream, C.warm, '#FF6B6B', C.gold];
export function Particle({ p, angle, radius, color, size }) {
  const st = useAnimatedStyle(() => ({
    opacity: interpolate(p.value, [0, 0.1, 1], [0, 1, 0]),
    transform: [{ translateX: Math.cos(angle) * radius * p.value }, { translateY: Math.sin(angle) * radius * p.value + radius * 0.5 * p.value * p.value }, { scale: 1 - 0.5 * p.value }]
  }));
  return <Animated.View style={[{ position: 'absolute', left: -size / 2, top: -size / 2, width: size, height: size, borderRadius: size / 2, backgroundColor: color }, st]} />;
}
export function Burst({ x, y, colors = FW, r = 60, n = 20, dur = 1800, size = 4 }) {
  const p = useSharedValue(0);
  useEffect(() => { p.value = withTiming(1, { duration: dur, easing: Easing.out(Easing.cubic) }); return () => cancelAnimation(p); }, []);
  const dots = useMemo(() => Array.from({ length: n }, (_, i) => ({ a: (i / n) * Math.PI * 2, r: i % 2 ? r : r * 0.62, c: colors[i % colors.length], s: i % 2 ? size : size * 0.75 })), [r, n]);
  return <View style={{ position: 'absolute', left: x, top: y }} pointerEvents="none">{dots.map((d, i) => <Particle key={i} p={p} angle={d.a} radius={d.r} color={d.c} size={d.s} />)}</View>;
}

export function Fireworks({ on, w, h, interval = 800, max = 5, rMin = 0.14, rMax = 0.22, yMin = 0.08, yMax = 0.42, n = 22, size = 4, dur = 1800 }) {
  const [list, setList] = useState([]); const k = useRef(0);
  useEffect(() => {
    if (!on || !w || !h) { setList([]); return undefined; }
    const add = () => { k.current += 1; const id = k.current;
      setList((l) => [...l.slice(-(max - 1)), { id, x: w * (0.12 + Math.random() * 0.76), y: h * (yMin + Math.random() * (yMax - yMin)), colors: FW, r: Math.min(w, h) * (rMin + Math.random() * (rMax - rMin)) }]); };
    add(); const t = setInterval(add, interval);
    return () => clearInterval(t);
  }, [on, w, h, interval, max]);
  return <>{list.map((b) => <Burst key={b.id} {...b} n={n} size={size} dur={dur} />)}</>;
}
export function Dust({ i, w, h, run, size = 3 }) {
  const v = useSharedValue(0);
  const cfg = useMemo(() => ({ x: Math.random() * w, y: h * (0.3 + Math.random() * 0.6), d: 3000 + Math.random() * 3000, s: size - 1 + Math.random() * 2 }), [w, h]);
  useEffect(() => { if (run) v.value = withDelay(i * 150, withRepeat(withTiming(1, { duration: cfg.d, easing: Easing.inOut(Easing.quad) }), -1, true)); else v.value = 0; return () => cancelAnimation(v); }, [run]);
  const st = useAnimatedStyle(() => ({ opacity: interpolate(v.value, [0, 0.5, 1], [0, 0.85, 0.1]) * (run ? 1 : 0), transform: [{ translateY: -36 * v.value }, { translateX: 8 * Math.sin(v.value * 6) }] }));
  return <Animated.View pointerEvents="none" style={[{ position: 'absolute', left: cfg.x, top: cfg.y, width: cfg.s, height: cfg.s, borderRadius: cfg.s, backgroundColor: C.gold }, st]} />;
}
export function Twinkle({ i, w, h, run }) {
  const v = useSharedValue(0);
  const cfg = useMemo(() => ({ x: Math.random() * w, y: Math.random() * h, d: 700 + Math.random() * 900, s: 2 + Math.random() * 2 }), [w, h]);
  useEffect(() => { if (run) v.value = withDelay(i * 120, withRepeat(withTiming(1, { duration: cfg.d }), -1, true)); else v.value = 0; return () => cancelAnimation(v); }, [run]);
  const st = useAnimatedStyle(() => ({ opacity: 0.1 + 0.7 * v.value, transform: [{ scale: 0.6 + 0.8 * v.value }] }));
  return <Animated.View pointerEvents="none" style={[{ position: 'absolute', left: cfg.x, top: cfg.y, width: cfg.s, height: cfg.s, borderRadius: cfg.s, backgroundColor: C.cream }, st]} />;
}
export function Confetti({ i, w, h }) {
  const v = useSharedValue(0); const c = useMemo(() => ({ x: Math.random() * w, d: 6000 + Math.random() * 3000, col: [C.gold, C.red, C.cream][i % 3] }), [w]);
  useEffect(() => { v.value = withDelay(i * 280, withRepeat(withTiming(1, { duration: c.d, easing: Easing.linear }), -1, false)); return () => cancelAnimation(v); }, []);
  const st = useAnimatedStyle(() => ({ opacity: 0.8, transform: [{ translateY: -20 + (h + 40) * v.value }, { translateX: 14 * Math.sin(v.value * 12 + i) }, { rotate: `${v.value * 540}deg` }] }));
  return <Animated.View pointerEvents="none" style={[{ position: 'absolute', left: c.x, top: 0, width: 6, height: 10, backgroundColor: c.col }, st]} />;
}

export function Ambient({ w, h, active }) {
  if (!w || !h) return null;
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]}>
      {Array.from({ length: 8 }, (_, i) => <Twinkle key={`t${i}`} i={i} w={w} h={h} run={active} />)}
      {Array.from({ length: 5 }, (_, i) => <Dust key={`d${i}`} i={i} w={w} h={h} run={active} size={3} />)}
      <View style={{ opacity: 0.7 }}><Fireworks on={active} w={w} h={h} interval={2600} max={2} rMin={0.16} rMax={0.26} yMin={0.1} yMax={0.6} n={12} size={3} dur={1500} /></View>
    </View>
  );
}
export function GlowRing({ active, radius = 18, inset = 3 }) {
  const v = useSharedValue(0);
  useEffect(() => { if (active) v.value = withRepeat(withTiming(1, { duration: 1800, easing: Easing.inOut(Easing.sin) }), -1, true); else { cancelAnimation(v); v.value = 0; } return () => cancelAnimation(v); }, [active]);
  const st = useAnimatedStyle(() => ({ opacity: 0.1 + 0.25 * v.value }));
  return <Animated.View pointerEvents="none" style={[{ position: 'absolute', top: -inset, left: -inset, right: -inset, bottom: -inset, borderRadius: radius + inset, backgroundColor: C.gold }, st]} />;
}

const Ctx = createContext({ burst: () => {}, celebrate: () => {}, pop: () => {}, reduce: false });
export const useFX = () => useContext(Ctx);
const LEVELS = { spark: { n: 8, r: 26, dur: 550, size: 3, colors: [C.gold, C.warm, C.cream] }, burst: { n: 14, r: 46, dur: 900, size: 4, colors: [C.gold, C.cream, C.warm, '#FF6B6B'] } };
export function FXProvider({ children }) {
  const reduce = useReduceMotion(); const { width, height } = useWindowDimensions();
  const [list, setList] = useState([]); const k = useRef(0); const timers = useRef(new Set());
  const later = useCallback((fn, ms) => { const t = setTimeout(() => { timers.current.delete(t); fn(); }, ms); timers.current.add(t); }, []);
  useEffect(() => () => { timers.current.forEach(clearTimeout); }, []);
  const add = useCallback((x, y, level) => { k.current += 1; const id = k.current;
    setList((l) => [...l.slice(-5), { id, x, y, ...(LEVELS[level] || LEVELS.spark) }]); later(() => setList((l) => l.filter((b) => b.id !== id)), 1300); }, [later]);
  const value = useMemo(() => ({
    reduce,
    burst: (x, y, level = 'spark') => { if (!reduce && Number.isFinite(x) && Number.isFinite(y)) add(x, y, level); },
    pop: () => { if (!reduce) add(width / 2, height * 0.5, 'spark'); },
    celebrate: () => { if (reduce) return; add(width * 0.3, height * 0.4, 'burst'); later(() => add(width * 0.7, height * 0.33, 'burst'), 220); later(() => add(width * 0.5, height * 0.25, 'burst'), 450); }
  }), [reduce, width, height, add, later]);
  return (
    <Ctx.Provider value={value}>
      <View style={{ flex: 1 }}>
        {children}
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>{list.map((b) => <Burst key={b.id} x={b.x} y={b.y} colors={b.colors} r={b.r} n={b.n} dur={b.dur} size={b.size} />)}</View>
      </View>
    </Ctx.Provider>
  );
}

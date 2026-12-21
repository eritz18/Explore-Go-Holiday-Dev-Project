import React, { useEffect, useRef, useState } from 'react';
import { View, TextInput, Pressable, Modal, Keyboard, Platform, useWindowDimensions } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, useAnimatedScrollHandler, withSpring, withTiming, withSequence, withRepeat, Easing, FadeInDown, SlideInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { C, R } from '../constants/theme';
import { parseDate } from '../utils/helpers';
import { Text } from './Text';
import { useFX } from './Effects';

export function useLayout() {
  const { width, height } = useWindowDimensions();
  const ins = useSafeAreaInsets();
  const pad = width < 360 ? 14 : width < 600 ? 18 : 28;
  const cw = Math.max(240, Math.min(width - ins.left - ins.right - pad * 2, 960));
  const cols = cw < 300 ? 1 : cw < 640 ? 2 : 3, gap = 12;
  return { width, height, ins, pad, cw, cols, gap, colW: (cw - gap * (cols - 1)) / cols, wide: cw >= 640,
    land: width > height, f: (n) => Math.round(n * Math.min(Math.max(width / 390, 0.88), 1.15)) };
}

const AP = Animated.createAnimatedComponent(Pressable);

export function Tap({ onPress, level = 'none', scaleTo = 0.97, style, children, entering, ...rest }) {
  const fx = useFX(); const sc = useSharedValue(1);
  const st = useAnimatedStyle(() => ({ transform: [{ scale: sc.value }] }));
  return (
    <AP {...rest} entering={entering}
      onPressIn={() => { sc.value = withSpring(scaleTo, { damping: 15, stiffness: 320 }); }}
      onPressOut={() => { sc.value = withSpring(1, { damping: 12, stiffness: 260 }); }}
      onPress={(e) => { if (level !== 'none') fx.burst(e.nativeEvent.pageX, e.nativeEvent.pageY, level); if (onPress) onPress(e); }}
      style={[style, st]}>{children}</AP>
  );
}

export function Screen({ title, sub, back, right, children, bottom = 28, scrollY }) {
  const L = useLayout(); const nav = useNavigation();
  const onScroll = useAnimatedScrollHandler((e) => { if (scrollY) scrollY.value = e.contentOffset.y; });
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <Animated.ScrollView onScroll={onScroll} scrollEventThrottle={16} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
        contentContainerStyle={{ alignItems: 'center', paddingTop: L.ins.top + 10, paddingBottom: bottom + (back ? L.ins.bottom : 0), paddingLeft: L.ins.left, paddingRight: L.ins.right }}>
        <View style={{ width: L.cw }}>
          {back ? <Pressable onPress={() => nav.goBack()} accessibilityLabel="Go back" hitSlop={8} style={{ height: 40, width: 40, justifyContent: 'center' }}><Ionicons name="arrow-back" size={24} color={C.text} /></Pressable> : null}
          {title ? (
            <Animated.View entering={FadeInDown.duration(320)} style={{ flexDirection: 'row', alignItems: 'flex-start', marginTop: 6, marginBottom: 16 }}>
              <View style={{ flex: 1, minWidth: 0, paddingRight: right ? 10 : 0 }}>
                <Text style={{ fontSize: L.f(30), lineHeight: L.f(36), fontWeight: '800', letterSpacing: -0.8, color: C.text }}>{title}</Text>
                {sub ? <Text style={{ fontSize: L.f(14), color: C.sub, marginTop: 4, lineHeight: L.f(20) }}>{sub}</Text> : null}
              </View>
              {right ? <View style={{ flexShrink: 0, paddingTop: 4 }}>{right}</View> : null}
            </Animated.View>
          ) : null}
          {children}
        </View>
      </Animated.ScrollView>
    </View>
  );
}
export const Card = ({ children, style, onPress, dark, fx = 'spark', ...rest }) => {
  const s = [{ backgroundColor: dark ? C.navy : C.white, borderRadius: R.l, padding: 16, borderWidth: dark ? 0 : 1, borderColor: C.line }, style];
  const fx0 = useFX(); const enter = fx0.reduce ? undefined : FadeInDown.duration(320);
  return onPress ? <Tap {...rest} onPress={onPress} level={fx} style={s}>{children}</Tap> : <Animated.View {...rest} entering={enter} style={s}>{children}</Animated.View>;
};
export const H2 = ({ children, right }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 24, marginBottom: 10 }}>
    <Text style={{ flex: 1, minWidth: 0, fontSize: 19, lineHeight: 25, fontWeight: '700', color: C.text, letterSpacing: -0.3, paddingRight: right ? 8 : 0 }}>{children}</Text>{right ? <View style={{ flexShrink: 0 }}>{right}</View> : null}
  </View>
);
export function Btn({ label, icon, onPress, kind = 'primary', small, style, fx }) {
  const bg = { primary: C.red, gold: C.gold, ghost: C.white, dark: C.navy, danger: C.white }[kind];
  const fg = { primary: C.white, gold: C.navy, ghost: C.text, dark: C.white, danger: C.red }[kind];
  return (
    <Tap onPress={onPress} level={fx || (kind === 'primary' || kind === 'gold' ? 'spark' : 'none')} scaleTo={0.95} accessibilityRole="button" accessibilityLabel={label}
      style={[{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: bg, borderRadius: R.m, paddingVertical: small ? 8 : 13, paddingHorizontal: small ? 12 : 18, minHeight: small ? 36 : 46, maxWidth: '100%',
        borderWidth: kind === 'ghost' || kind === 'danger' ? 1 : 0, borderColor: kind === 'danger' ? C.red : C.line }, style]}>
      {icon ? <Ionicons name={icon} size={small ? 16 : 18} color={fg} style={{ marginRight: label ? 6 : 0 }} /> : null}
      {label ? <Text numberOfLines={2} style={{ flexShrink: 1, textAlign: 'center', color: fg, fontWeight: '700', fontSize: small ? 13 : 15 }}>{label}</Text> : null}
    </Tap>
  );
}
export const IconBtn = ({ icon, onPress, color = C.sub, label }) => (
  <Pressable onPress={onPress} accessibilityLabel={label} hitSlop={4} style={{ width: 38, height: 40, alignItems: 'center', justifyContent: 'center' }}>
    <Ionicons name={icon} size={20} color={color} />
  </Pressable>
);
export const Chip = ({ label, active, onPress }) => (
  <Tap onPress={onPress} scaleTo={0.94} style={{ paddingHorizontal: 14, paddingVertical: 8, borderRadius: R.m, marginRight: 8, marginBottom: 8, backgroundColor: active ? C.navy : C.white, borderWidth: 1, borderColor: active ? C.navy : C.line, maxWidth: '100%' }}>
    <Text style={{ color: active ? C.white : C.text, fontWeight: '600', fontSize: 13 }}>{label}</Text>
  </Tap>
);
export function Bar({ pct, color = C.red, track = C.line, h = 8 }) {
  const v = useSharedValue(0); const p = Math.max(0, Math.min(100, Number(pct) || 0));
  useEffect(() => { v.value = withTiming(p, { duration: 650, easing: Easing.out(Easing.cubic) }); }, [p]);
  const st = useAnimatedStyle(() => ({ width: `${v.value}%` }));
  return <View style={{ height: h, borderRadius: h / 2, backgroundColor: track, overflow: 'hidden' }}><Animated.View style={[{ height: h, backgroundColor: color }, st]} /></View>;
}
export function CheckBox({ on, size = 24, color = C.ok }) {
  const sc = useSharedValue(1); const first = useRef(true);
  useEffect(() => { if (first.current) { first.current = false; return; } sc.value = withSequence(withTiming(0.65, { duration: 80 }), withSpring(1, { damping: 6, stiffness: 260 })); }, [on]);
  const st = useAnimatedStyle(() => ({ transform: [{ scale: sc.value }] }));
  return <Animated.View style={st}><Ionicons name={on ? 'checkbox' : 'square-outline'} size={size} color={on ? color : C.sub} /></Animated.View>;
}
export function Empty({ icon = 'albums-outline', title, text, action }) {
  const v = useSharedValue(0); const { reduce } = useFX();
  useEffect(() => { if (!reduce) v.value = withRepeat(withTiming(1, { duration: 1600, easing: Easing.inOut(Easing.sin) }), -1, true); }, [reduce]);
  const st = useAnimatedStyle(() => ({ transform: [{ translateY: -5 * v.value }] }));
  return (
    <Animated.View entering={FadeInDown.duration(320)} style={{ alignItems: 'center', padding: 24, backgroundColor: C.white, borderRadius: R.l, borderWidth: 1, borderColor: C.line }}>
      <Animated.View style={st}><Ionicons name={icon} size={34} color={C.sub} /></Animated.View>
      <Text style={{ fontSize: 16, fontWeight: '700', color: C.text, marginTop: 10, textAlign: 'center' }}>{title}</Text>
      {text ? <Text style={{ color: C.sub, marginTop: 4, textAlign: 'center', lineHeight: 20 }}>{text}</Text> : null}
      {action ? <View style={{ marginTop: 14, maxWidth: '100%' }}>{action}</View> : null}
    </Animated.View>
  );
}
export const SearchBox = ({ value, onChange, placeholder = 'Search destinations' }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.white, borderRadius: R.m, borderWidth: 1, borderColor: C.line, paddingLeft: 12, marginBottom: 12 }}>
    <Ionicons name="search" size={18} color={C.sub} />
    <TextInput value={value} onChangeText={onChange} placeholder={placeholder} placeholderTextColor={C.sub} maxFontSizeMultiplier={1.25} style={{ flex: 1, minWidth: 0, paddingVertical: 12, paddingHorizontal: 8, color: C.text, fontSize: 15 }} />
    {value ? <IconBtn icon="close-circle" onPress={() => onChange('')} label="Clear search" /> : <View style={{ width: 12 }} />}
  </View>
);
export const Grid = ({ children }) => { const L = useLayout();
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -L.gap / 2 }}>{React.Children.toArray(children).map((c, i) => (
    <Animated.View key={c.key || i} entering={FadeInDown.delay(Math.min(i, 8) * 45).duration(320)} style={{ width: L.colW + L.gap, paddingHorizontal: L.gap / 2, marginBottom: L.gap }}>{c}</Animated.View>))}</View>; };

function useKeyboard() {
  const [h, setH] = useState(0);
  useEffect(() => {
    const ios = Platform.OS === 'ios';
    const a = Keyboard.addListener(ios ? 'keyboardWillShow' : 'keyboardDidShow', (e) => setH(e.endCoordinates.height));
    const b = Keyboard.addListener(ios ? 'keyboardWillHide' : 'keyboardDidHide', () => setH(0));
    return () => { a.remove(); b.remove(); };
  }, []);
  return h;
}
export function FormModal({ visible, title, fields, initial, onSave, onClose, validate, saveLabel = 'Save' }) {
  const [v, setV] = useState({}); const [err, setErr] = useState({}); const { height } = useWindowDimensions(); const ins = useSafeAreaInsets(); const kb = useKeyboard();
  useEffect(() => { if (visible) { setV({ ...(initial || {}) }); setErr({}); } }, [visible]);
  const submit = () => {
    const e = {};
    fields.forEach((f) => {
      const s = String(v[f.key] == null ? '' : v[f.key]).trim();
      if (f.req && !s) e[f.key] = `${f.label} is required`;
      else if (s && f.type === 'number' && (isNaN(Number(s)) || Number(s) < 0)) e[f.key] = 'Enter a valid positive number';
      else if (s && f.type === 'date' && !parseDate(s)) e[f.key] = 'Use a real date as YYYY-MM-DD';
      else if (s && f.type === 'time' && !/^([01]\d|2[0-3]):[0-5]\d$/.test(s)) e[f.key] = 'Use 24-hour time as HH:MM';
    });
    Object.assign(e, validate ? validate(v) || {} : {});
    setErr(e);
    if (!Object.keys(e).length) { Keyboard.dismiss(); onSave(v); }
  };
  const maxH = Math.max(220, kb ? height - kb - ins.top - 12 : height * 0.9);
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent navigationBarTranslucent supportedOrientations={['portrait', 'landscape']}>
      <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(20,33,61,0.5)', paddingBottom: kb }}>
        <Pressable style={{ flex: 1 }} onPress={onClose} accessibilityLabel="Close form" />
        <Animated.View entering={SlideInDown.duration(280)} style={{ maxHeight: maxH, backgroundColor: C.white, borderTopLeftRadius: R.l, borderTopRightRadius: R.l, width: '100%', maxWidth: 640, alignSelf: 'center', paddingLeft: ins.left, paddingRight: ins.right }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16, paddingBottom: 4 }}>
            <Text style={{ flex: 1, minWidth: 0, fontSize: 20, fontWeight: '800', color: C.text }}>{title}</Text>
            <IconBtn icon="close" onPress={onClose} color={C.text} label="Close" />
          </View>
          <Animated.ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 16, paddingTop: 8, paddingBottom: 16 + (kb ? 0 : ins.bottom) }}>
            {fields.map((f) => (
              <View key={f.key} style={{ marginBottom: 14 }}>
                <Text style={{ fontSize: 13, fontWeight: '700', color: C.text, marginBottom: 6 }}>{f.label}{f.req ? ' *' : ''}</Text>
                {f.type === 'chips' ? (
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{f.options.map((o) => <Chip key={o.value} label={o.label} active={v[f.key] === o.value} onPress={() => setV({ ...v, [f.key]: o.value })} />)}</View>
                ) : (
                  <TextInput value={String(v[f.key] == null ? '' : v[f.key])} onChangeText={(t) => setV({ ...v, [f.key]: t })} multiline={f.multiline} maxFontSizeMultiplier={1.25}
                    keyboardType={f.type === 'number' ? 'numeric' : 'default'} placeholder={f.placeholder} placeholderTextColor={C.sub} autoCapitalize={f.type === 'date' || f.type === 'time' ? 'none' : 'sentences'}
                    style={{ borderWidth: 1, borderColor: err[f.key] ? C.red : C.line, borderRadius: R.m, paddingHorizontal: 12, paddingVertical: 11, fontSize: 15, color: C.text, minHeight: f.multiline ? 80 : 46, textAlignVertical: f.multiline ? 'top' : 'center' }} />
                )}
                {err[f.key] ? <Text style={{ color: C.red, fontSize: 12, marginTop: 4 }}>{err[f.key]}</Text> : null}
              </View>
            ))}
            <Btn label={saveLabel} onPress={submit} fx="none" />
          </Animated.ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}

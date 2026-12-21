import { Alert } from 'react-native';
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
export const pad = (n) => String(n).padStart(2, '0');
export const toKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const arr = (x) => (Array.isArray(x) ? x : []);
export function parseDate(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '').trim());
  if (!m) return null;
  const y = +m[1], mo = +m[2], d = +m[3], dt = new Date(y, mo - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d ? dt : null;
}
export function fmtDate(s) {
  const d = parseDate(s);
  return d ? `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}` : 'No date';
}
export function tripDays(a, b) {
  const x = parseDate(a), y = parseDate(b);
  return x && y && y >= x ? Math.round((y - x) / 86400000) + 1 : 0;
}
export function tripStatus(t) {
  const s = parseDate(t && t.start), e = parseDate(t && t.end), now = parseDate(toKey(new Date()));
  if (!s || !e) return 'upcoming';
  if (e < now) return 'completed';
  return s <= now ? 'ongoing' : 'upcoming';
}
export const money = (n) => '\u20B1' + Math.round(Number(n) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const moneyShort = (n) => { const v = Number(n) || 0; return '\u20B1' + (v >= 1e6 ? `${+(v / 1e6).toFixed(1)}M` : v >= 1e3 ? `${+(v / 1e3).toFixed(1)}k` : Math.round(v)); };
export function getCountdown(now = Date.now()) {
  const target = new Date(2027, 0, 1, 0, 0, 0).getTime(); // local timezone
  const diff = target - now;
  if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0, done: true };
  const t = Math.floor(diff / 1000);
  return { d: Math.floor(t / 86400), h: Math.floor((t % 86400) / 3600), m: Math.floor((t % 3600) / 60), s: t % 60, done: false };
}
export const sortActs = (list) => arr(list).slice().sort((a, b) => `${a.date} ${a.time || '00:00'}`.localeCompare(`${b.date} ${b.time || '00:00'}`));
export function budgetSummary(budget, expenses) {
  const list = arr(expenses), byCat = {};
  list.forEach((e) => { byCat[e.category] = (byCat[e.category] || 0) + (Number(e.amount) || 0); });
  const total = list.reduce((s, e) => s + (Number(e.amount) || 0), 0), b = Number(budget) || 0;
  return { total, remaining: b - total, pct: b > 0 ? Math.round((total / b) * 100) : 0, byCat };
}
export const packPct = (items) => { const l = arr(items); return l.length ? Math.round((l.filter((i) => i.done).length / l.length) * 100) : 0; };
export const confirm = (title, msg, onYes, label = 'Delete') =>
  Alert.alert(title, msg, [{ text: 'Cancel', style: 'cancel' }, { text: label, style: 'destructive', onPress: onYes }]);

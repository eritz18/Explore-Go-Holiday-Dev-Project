import React from 'react';
import { View } from 'react-native';
import { C } from '../constants/theme';

const N = C.navy, Rd = C.red, G = C.gold, W = C.warm, K = C.cream, T = C.teal, Gr = C.green, S = C.sand, BR = '#8B5E3C', SKY = '#3D5A80', SK2 = '#6C8EBF';
const ART = {
  tower: [['b',8,88,84,4,N],['t',36,18,28,70,N],['t',44,56,12,32,'bg'],['b',32,52,36,4,Rd],['b',40,34,20,3,Rd],['b',48.5,4,3,16,N],['b',30,86,10,3,Rd],['b',60,86,10,3,Rd]],
  column: [['t',18,6,64,14,N],['b',22,20,56,6,Rd],['b',32,26,36,52,K,0],['b',40,26,3,52,'#D9CBA5'],['b',48.5,26,3,52,'#D9CBA5'],['b',57,26,3,52,'#D9CBA5'],['b',26,78,48,6,Rd],['b',20,84,60,6,N]],
  umbrella: [['b',0,76,100,24,S],['b',0,68,100,10,T],['t',14,20,72,34,Rd],['t',34,20,32,34,G],['b',48.5,20,3,60,N],['c',84,18,8,G]],
  island: [['b',0,62,100,38,T],['t',16,40,68,24,S],['b',48,24,4,24,BR],['c',50,22,9,Gr],['c',42,26,6,Gr],['c',59,26,6,Gr],['c',82,16,8,G]],
  wave: [['c',28,52,26,T],['c',66,46,30,T],['b',0,56,100,44,T],['c',28,30,8,'bg'],['b',0,72,100,28,N],['c',80,18,9,G]],
  pine: [['t',22,52,56,30,Gr],['t',28,32,44,28,Gr],['t',34,12,32,26,Gr],['b',46,80,8,12,BR],['b',10,90,80,4,N]],
  surf: [['b',0,74,100,26,T],['b',40,8,20,76,G,10,18],['b',48.5,12,3,68,Rd,0,18],['c',20,20,8,W],['b',0,84,100,16,N]],
  hills: [['c',24,72,24,Gr],['c',56,68,28,'#4C9A5E'],['c',84,74,18,Gr],['b',0,76,100,24,'#2F6B3C'],['c',84,18,8,G]],
  heritage: [['b',44,6,12,18,K],['t',42,2,16,8,Rd],['b',18,24,64,56,S],['t',12,10,76,16,Rd,0],['b',43,56,14,24,N],['b',26,38,12,16,N],['b',62,38,12,16,N],['b',44,38,12,12,N],['b',8,80,84,6,N]],
  pagoda: [['t',40,2,20,10,Rd],['b',40,12,20,10,Rd],['t',24,22,52,10,N],['b',34,32,32,12,Rd],['t',16,44,68,12,N],['b',28,56,44,14,Rd],['t',8,68,84,14,N],['b',20,82,60,8,Rd]],
  temple: [['t',6,26,88,22,N],['b',14,48,72,6,N],['b',22,54,56,28,Rd],['b',28,54,5,28,G],['b',67,54,5,28,G],['b',44,62,12,20,N],['b',10,82,80,8,'#BFC4CC']],
  palace: [['b',6,26,88,6,N],['t',20,10,60,18,N],['b',14,32,72,34,Rd],['b',22,32,5,34,G],['b',37,32,5,34,G],['b',58,32,5,34,G],['b',73,32,5,34,G],['b',44,46,12,20,N],['b',6,66,88,6,'#BFC4CC'],['b',0,72,100,6,'#D4D8DE']],
  gate: [['b',12,44,28,44,N],['t',10,14,32,32,N],['b',60,44,28,44,N],['t',58,14,32,32,N],['b',40,76,20,12,'bg'],['t',16,24,20,20,Rd],['t',64,24,20,20,Rd],['b',6,88,88,5,Rd]],
  skyline: [['b',0,78,100,22,T],['b',20,30,12,50,N],['b',38,30,12,50,N],['b',56,30,12,50,N],['b',14,22,60,8,G,4],['b',78,48,6,30,SK2],['c',92,70,6,W],['b',70,60,16,18,SKY]],
  mountain: [['t',6,26,60,58,SKY],['t',42,38,52,46,SK2],['t',24,26,24,22,C.white],['t',66,38,14,14,C.white],['b',0,84,100,16,Gr],['c',84,16,8,G]]
};
export default function Illustration({ art = 'wave', size = 96, tint = 'transparent', style }) {
  const k = size / 100, items = ART[art] || ART.wave;
  const col = (c) => (c === 'bg' ? tint : c);
  return (
    <View style={[{ width: size, height: size }, style]} accessible accessibilityRole="image" accessibilityLabel={`${art} illustration`}>
      {items.map((p, i) => {
        if (p[0] === 'b') { const [, x, y, w, h, c, r = 0, rot = 0] = p;
          return <View key={i} style={{ position: 'absolute', left: x * k, top: y * k, width: w * k, height: h * k, backgroundColor: col(c), borderRadius: r * k, transform: [{ rotate: `${rot}deg` }] }} />; }
        if (p[0] === 't') { const [, x, y, w, h, c] = p;
          return <View key={i} style={{ position: 'absolute', left: x * k, top: y * k, width: 0, height: 0, borderLeftWidth: (w / 2) * k, borderRightWidth: (w / 2) * k, borderBottomWidth: h * k, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: col(c) }} />; }
        const [, cx, cy, r, c] = p;
        return <View key={i} style={{ position: 'absolute', left: (cx - r) * k, top: (cy - r) * k, width: 2 * r * k, height: 2 * r * k, borderRadius: r * k, backgroundColor: col(c) }} />;
      })}
    </View>
  );
}

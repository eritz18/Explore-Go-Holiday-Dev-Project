import 'react-native-gesture-handler';
import React from 'react';
import { Pressable, View } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withRepeat, withTiming } from 'react-native-reanimated';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { StoreProvider, useStore } from './src/hooks/useStore';
import { C } from './src/constants/theme';
import { FXProvider, useFX } from './src/components/Effects';
import { Text } from './src/components/Text';
import HomeScreen from './src/screens/HomeScreen';
import ExploreScreen from './src/screens/ExploreScreen';
import TripsScreen from './src/screens/TripsScreen';
import WishlistScreen from './src/screens/WishlistScreen';
import MoreScreen from './src/screens/MoreScreen';
import DetailsScreen from './src/screens/DetailsScreen';
import ItineraryScreen from './src/screens/ItineraryScreen';
import BudgetScreen from './src/screens/BudgetScreen';
import PackingScreen from './src/screens/PackingScreen';
import StatsScreen from './src/screens/StatsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import CelebrationScreen from './src/screens/CelebrationScreen';

const Tab = createBottomTabNavigator(); const Stack = createNativeStackNavigator();
const ICON = { Home: 'home', Explore: 'compass', 'My Trips': 'briefcase', Wishlist: 'heart', More: 'apps' };
function TabIcon({ name, color, focused }) {
  const sc = useSharedValue(1);
  React.useEffect(() => { sc.value = withSpring(focused ? 1.15 : 1, { damping: 9, stiffness: 220 }); }, [focused]);
  const st = useAnimatedStyle(() => ({ transform: [{ scale: sc.value }] }));
  return <Animated.View style={st}><Ionicons name={focused ? name : `${name}-outline`} size={23} color={color} /></Animated.View>;
}
function TabButton({ children, onPress, style, href, ...rest }) {
  const fx = useFX();
  return <Pressable {...rest} style={style} onPress={(e) => { fx.burst(e.nativeEvent.pageX, e.nativeEvent.pageY, 'spark'); if (onPress) onPress(e); }}>{children}</Pressable>;
}
function Splash() {
  const v = useSharedValue(0.4);
  React.useEffect(() => { v.value = withRepeat(withTiming(1, { duration: 700 }), -1, true); }, []);
  const st = useAnimatedStyle(() => ({ opacity: v.value }));
  return <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: C.bg }}><Animated.View style={st}><Text style={{ fontSize: 18, fontWeight: '800', letterSpacing: 2, color: C.red }}>EXPLORE GO</Text></Animated.View></View>;
}
function Tabs() {
  return (
    <Tab.Navigator screenOptions={({ route }) => ({ headerShown: false, animation: 'fade', tabBarAllowFontScaling: false, tabBarButton: (p) => <TabButton {...p} />, tabBarActiveTintColor: C.red, tabBarInactiveTintColor: C.sub,
      tabBarStyle: { backgroundColor: C.white, borderTopColor: C.line }, tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
      tabBarIcon: ({ color, focused }) => <TabIcon name={ICON[route.name]} color={color} focused={focused} /> })}>
      <Tab.Screen name="Home" component={HomeScreen} /><Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="My Trips" component={TripsScreen} /><Tab.Screen name="Wishlist" component={WishlistScreen} /><Tab.Screen name="More" component={MoreScreen} />
    </Tab.Navigator>
  );
}
function Root() {
  const { ready } = useStore();
  if (!ready) return <Splash />;
  return (
    <NavigationContainer theme={{ ...DefaultTheme, colors: { ...DefaultTheme.colors, background: C.bg } }}>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right', animationDuration: 280 }}>
        <Stack.Screen name="Tabs" component={Tabs} />
        <Stack.Screen name="Details" component={DetailsScreen} options={{ animation: 'fade_from_bottom' }} />
        <Stack.Screen name="Itinerary" component={ItineraryScreen} />
        <Stack.Screen name="Budget" component={BudgetScreen} />
        <Stack.Screen name="Packing" component={PackingScreen} />
        <Stack.Screen name="Stats" component={StatsScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Celebration" component={CelebrationScreen} options={{ animation: 'fade', presentation: 'fullScreenModal' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}><SafeAreaProvider><StoreProvider><FXProvider><StatusBar style="dark" /><Root /></FXProvider></StoreProvider></SafeAreaProvider></GestureHandlerRootView>
  );
}

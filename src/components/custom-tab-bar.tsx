import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Platform } from 'react-native';
import { Image } from 'expo-image';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { EmbodyColors, EmbodyAssets } from '@/constants/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TAB_ICONS = {
  index: {
    active: EmbodyAssets.homeActive,
    inactive: EmbodyAssets.homeInactive,
    label: 'Home',
  },
  'my-gigs': {
    active: EmbodyAssets.myGigsActive,
    inactive: EmbodyAssets.myGigsInactive,
    label: 'My Gigs',
  },
  wallet: {
    active: EmbodyAssets.walletActive,
    inactive: EmbodyAssets.walletInactive,
    label: 'Wallet',
  },
  profile: {
    active: EmbodyAssets.profileIcon,
    inactive: EmbodyAssets.profileIcon,
    label: 'Profile',
  },
} as const;

export default function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, 8);

  const leftTabs = state.routes.slice(0, 2);
  const rightTabs = state.routes.slice(2, 4);

  const renderTab = (route: (typeof state.routes)[number], index: number) => {
    const info = TAB_ICONS[route.name as keyof typeof TAB_ICONS];
    if (!info) return null;
    const isFocused = state.index === index;
    const onPress = () => {
      const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
      if (!isFocused && !event.defaultPrevented) {
        navigation.navigate(route.name);
      }
    };
    return (
      <TouchableOpacity key={route.key} style={styles.tabItem} onPress={onPress} activeOpacity={0.7}>
        <Image
          source={{ uri: isFocused ? info.active : info.inactive }}
          style={styles.tabIcon}
          contentFit="contain"
        />
        <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>{info.label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { paddingBottom: bottomPad }]}>
      {/* Dark bar */}
      <View style={styles.bar}>
        {/* Left tabs */}
        <View style={styles.side}>
          {leftTabs.map((route, i) => renderTab(route, i))}
        </View>

        {/* Center spacer for the raised button */}
        <View style={styles.centerSpacer} />

        {/* Right tabs */}
        <View style={styles.side}>
          {rightTabs.map((route, i) => renderTab(route, i + 2))}
        </View>
      </View>

      {/* Raised golden map button */}
      <TouchableOpacity style={styles.mapButton} activeOpacity={0.8}>
        <Image
          source={{ uri: EmbodyAssets.mapCenter }}
          style={styles.mapIcon}
          contentFit="contain"
        />
      </TouchableOpacity>
    </View>
  );
}

const BAR_HEIGHT = 68;
const MAP_BTN_SIZE = 55;
const MAP_BTN_RAISE = 22;

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    backgroundColor: 'transparent',
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1C1C1E',
    height: BAR_HEIGHT,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 22,
    paddingHorizontal: 10,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: { elevation: 8 },
    }),
  },
  side: {
    flexDirection: 'row',
    flex: 1,
  },
  centerSpacer: {
    width: MAP_BTN_SIZE + 20,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    gap: 5,
  },
  tabIcon: {
    width: 24,
    height: 24,
  },
  tabLabel: {
    fontSize: 12,
    color: EmbodyColors.white,
    fontWeight: '400',
  },
  tabLabelActive: {
    color: EmbodyColors.tabBarActive,
  },
  mapButton: {
    position: 'absolute',
    top: -(MAP_BTN_RAISE),
    alignSelf: 'center',
    width: MAP_BTN_SIZE,
    height: MAP_BTN_SIZE,
    borderRadius: 20,
    backgroundColor: EmbodyColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: EmbodyColors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 8,
      },
      android: { elevation: 6 },
    }),
  },
  mapIcon: {
    width: 24,
    height: 24,
  },
});

import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Platform } from 'react-native';
import { Image } from 'expo-image';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { EmbodyColors, EmbodyAssets } from '@/constants/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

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
          source={isFocused ? info.active : info.inactive}
          style={styles.tabIcon}
          contentFit="contain"
          tintColor={isFocused ? EmbodyColors.tabBarActive : '#666666'}
        />
        <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>{info.label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { paddingBottom: bottomPad, height: BAR_HEIGHT + bottomPad }]}>
      {/* Background SVG for the exact Figma cutout and curve */}
      <View style={StyleSheet.absoluteFill}>
        <Svg width="100%" height="100%" viewBox="0 0 435 82" preserveAspectRatio="none">
          <Path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M424.183 15.5586C430.322 16.1668 435 21.3308 435 27.5V67.2715C435 75.0035 428.732 81.2715 421 81.2715H14C6.268 81.2715 0 75.0035 0 67.2715V27.5C4.11841e-05 21.3308 4.6782 16.1668 10.8174 15.5586L166.439 0.141718C174.338 -0.640807 180.489 8.43931 180.489 16.377C180.489 36.5373 196.833 52.8809 216.993 52.8809C237.153 52.8808 253.496 36.5372 253.496 16.377C253.496 8.40584 259.675 -0.73847 267.608 0.0473513L424.183 15.5586Z"
            fill="#2A2A2A"
          />
        </Svg>
      </View>

      <View style={styles.barContent}>
        <View style={styles.side}>
          {leftTabs.map((route, i) => renderTab(route, i))}
        </View>
        <View style={styles.centerSpacer} />
        <View style={styles.side}>
          {rightTabs.map((route, i) => renderTab(route, i + 2))}
        </View>
      </View>

      {/* Raised golden map button */}
      <TouchableOpacity style={styles.mapButton} activeOpacity={0.8}>
        <Image
          source={EmbodyAssets.mapCenter}
          style={styles.mapIcon}
          contentFit="contain"
          tintColor="#FFFFFF"
        />
      </TouchableOpacity>
    </View>
  );
}

const BAR_HEIGHT = 82; // Matches SVG height perfectly
const MAP_BTN_SIZE = 55;
const MAP_BTN_RAISE = 40; // Adjusted to float perfectly inside the cutout curve

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -6 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
      },
      android: { elevation: 12 },
    }),
  },
  barContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingTop: 15,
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
    color: '#666666',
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

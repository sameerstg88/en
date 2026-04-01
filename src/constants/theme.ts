import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

// Embody Now brand colors
export const EmbodyColors = {
  primary: '#C8A23D',
  primaryLight: '#FFE27D',
  primaryLighter: '#FFE553',
  primaryBg: '#FFFADE',
  primaryBgAlt: '#F9F0BF',
  dark: '#2A2A2A',
  darkMid: 'rgba(42, 42, 42, 0.5)',
  darkLight: 'rgba(42, 42, 42, 0.3)',
  darkFaint: 'rgba(42, 42, 42, 0.1)',
  darkBorder: 'rgba(42, 42, 42, 0.25)',
  darkBorderFaint: 'rgba(42, 42, 42, 0.2)',
  white: '#FFFFFF',
  black: '#000000',
  orange: '#FF8D28',
  blue: '#0088FF',
  gray: '#A6A9B3',
  tabBarBg: '#1A1A1A',
  tabBarActive: '#F6E47E',
} as const;

// Figma-served asset URLs (from localhost MCP server)
export const EmbodyAssets = {
  // Backgrounds
  screenBg: require('@/assets/images/screenBg.png'),
  // Logos
  logoLight: require('@/assets/images/logoLight.png'),
  logoDark: require('@/assets/images/logoDark.png'),
  // Tab icons
  homeActive: require('@/assets/images/placeholder.svg'),
  homeInactive: require('@/assets/images/placeholder.svg'),
  myGigsActive: require('@/assets/images/placeholder.svg'),
  myGigsInactive: require('@/assets/images/placeholder.svg'),
  walletActive: require('@/assets/images/placeholder.svg'),
  walletInactive: require('@/assets/images/placeholder.svg'),
  profileIcon: require('@/assets/images/placeholder.svg'),
  mapCenter: require('@/assets/images/placeholder.svg'),
  // Header icons
  messageIcon: require('@/assets/images/placeholder.svg'),
  notificationIcon: require('@/assets/images/placeholder.svg'),
  // Common icons
  locationPin: require('@/assets/images/placeholder.svg'),
  locationPinSmall: require('@/assets/images/placeholder.svg'),
  heartOutline: require('@/assets/images/placeholder.svg'),
  heartBold: require('@/assets/images/placeholder.svg'),
  calendarIcon: require('@/assets/images/placeholder.svg'),
  eyeIcon: require('@/assets/images/placeholder.svg'),
  appleIcon: require('@/assets/images/placeholder.svg'),
  googleIcon: require('@/assets/images/placeholder.svg'),
  plusIcon: require('@/assets/images/placeholder.svg'),
  minusIcon: require('@/assets/images/placeholder.svg'),
  giftIcon: require('@/assets/images/placeholder.svg'),
  heartSmall: require('@/assets/images/placeholder.svg'),
  redeemIcon: require('@/assets/images/placeholder.svg'),
  searchIcon: require('@/assets/images/placeholder.svg'),
  filterIcon: require('@/assets/images/placeholder.svg'),
  // Home screen images
  userAvatar: require('@/assets/images/userAvatar.png'),
  featuredBanner: require('@/assets/images/featuredBanner.png'),
  eventCard1: require('@/assets/images/eventCard1.png'),
  eventCard2: require('@/assets/images/eventCard2.png'),
  activeGig1: require('@/assets/images/activeGig1.png'),
  // My Gigs images
  gigImage1: require('@/assets/images/gigImage1.png'),
  gigImage2: require('@/assets/images/gigImage2.png'),
  gigImage3: require('@/assets/images/gigImage3.png'),
  // Choose Role images
  volunteerCard: require('@/assets/images/volunteerCard.png'),
  orgCard: require('@/assets/images/orgCard.png'),
  // Wallet - Claim Rewards voucher card backgrounds
  voucherStarbucks: require('@/assets/images/voucherStarbucks.png'),
  voucherNike: require('@/assets/images/voucherNike.png'),
  voucherHM: require('@/assets/images/voucherHM.png'),
  // Voucher brand logos (circular)
  logoStarbucks: require('@/assets/images/logoStarbucks.png'),
  logoNike: require('@/assets/images/logoNike.png'),
  logoHM: require('@/assets/images/logoHM.png'),
  // Event Screen - main hero photo
  eventHero: require('@/assets/images/eventHero.png'),
  // Event Screen - side gallery photos
  eventPhoto1: require('@/assets/images/eventPhoto1.png'),
  eventPhoto2: require('@/assets/images/eventPhoto2.png'),
  eventPhoto3: require('@/assets/images/eventPhoto3.png'),
  eventPhoto4: require('@/assets/images/eventPhoto4.png'),
  // Volunteer avatars (stacked on Event Screen)
  volunteerAvatar1: require('@/assets/images/volunteerAvatar1.png'),
  volunteerAvatar2: require('@/assets/images/volunteerAvatar2.png'),
  volunteerAvatar3: require('@/assets/images/volunteerAvatar3.png'),
  // Map background texture (used in event details map widget)
  mapBg: require('@/assets/images/mapBg.png'),
  // Wallet coupon / voucher UI elements
  couponBg: require('@/assets/images/placeholder.svg'),
  voucherCardOverlay: require('@/assets/images/placeholder.svg'),
  starIcon: require('@/assets/images/placeholder.svg'),
} as const;

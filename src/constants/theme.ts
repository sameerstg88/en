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
  homeActive: 'http://localhost:3845/assets/6ee073935a6bbb0b9bc9ecf9c9d447a6659fefba.svg',
  homeInactive: 'http://localhost:3845/assets/3162cd94020a955e770befd323ba9163eef7bfdf.svg',
  myGigsActive: 'http://localhost:3845/assets/798b8d6859235f38b40cfec63e3dde13df08e0ce.svg',
  myGigsInactive: 'http://localhost:3845/assets/97696b166ee26705741031feb0d7b612ac4f6c0e.svg',
  walletActive: 'http://localhost:3845/assets/fca19ae9556988bcdd8c71cd6cfc9341b00257c6.svg',
  walletInactive: 'http://localhost:3845/assets/3cad218c2f84646de9db88dc8ec786ec1bb75ccc.svg',
  profileIcon: 'http://localhost:3845/assets/c1baa4f8a9eeda81736b91b9c0c715534fdd0d3a.svg',
  mapCenter: 'http://localhost:3845/assets/95094261ef7c4065bbccbb0800a2350e712c2854.svg',
  // Header icons
  messageIcon: 'http://localhost:3845/assets/adca0abc65a49ef4a9fb27b1c75727a4f450d5e3.svg',
  notificationIcon: 'http://localhost:3845/assets/e1a386d54cf877ea2692a923b0ad0f9ae55a27a2.svg',
  // Common icons
  locationPin: 'http://localhost:3845/assets/8ca1404b6571db369cdfe588012535022ad7e519.svg',
  locationPinSmall: 'http://localhost:3845/assets/c435ca59d0254bf8e6d134f436900356c124f0a4.svg',
  heartOutline: 'http://localhost:3845/assets/ee274c2b53c6bac9685adf7bef87c6f8862d7c21.svg',
  heartBold: 'http://localhost:3845/assets/e6d9b566b3a81f4591e227728c76973f42869d3c.svg',
  calendarIcon: 'http://localhost:3845/assets/edf940ca2f97fbbf5e9a6299291728a66a0ef82c.svg',
  eyeIcon: 'http://localhost:3845/assets/51d38df7bddd016e744a8df4a4950a9e86f159cd.svg',
  appleIcon: 'http://localhost:3845/assets/f44b2b297f954232e47822a4e9383a375f02d398.svg',
  googleIcon: 'http://localhost:3845/assets/55b5c637059a9ff07b512a1ccc0edc83a55084a7.svg',
  plusIcon: 'http://localhost:3845/assets/d15aad215594b12e2e475c6c449d55e42251b5a3.svg',
  minusIcon: 'http://localhost:3845/assets/7dc1144388c46d9d657719cef017dae9efd0b0f5.svg',
  giftIcon: 'http://localhost:3845/assets/1d2716816e74b27997f841c42af67c1fa35a2125.svg',
  heartSmall: 'http://localhost:3845/assets/81efd6f26a17397fdc2e4467a78da64cf30fc2a2.svg',
  redeemIcon: 'http://localhost:3845/assets/356cb21600737d6204fa5ef5ad4db6275468d6be.svg',
  searchIcon: 'http://localhost:3845/assets/34a824619d22ffc4e53899b4973c43d120ef03ab.svg',
  filterIcon: 'http://localhost:3845/assets/bacd5b8060c0b073cf35ca551ae6976d00e1b982.svg',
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
  volunteerAvatar2: 'http://localhost:3845/assets/ea720abd5b92c264c19b062a6eb646cfb048d657.png',
  volunteerAvatar3: require('@/assets/images/volunteerAvatar3.png'),
  // Map background texture (used in event details map widget)
  mapBg: require('@/assets/images/mapBg.png'),
  // Wallet coupon / voucher UI elements
  couponBg: 'http://localhost:3845/assets/b13cfa7e69ac77e581e337b6632f27226139d5e5.svg',
  voucherCardOverlay: 'http://localhost:3845/assets/163e709548b5fae3fbb9959c7db0512734171a2e.svg',
  starIcon: 'http://localhost:3845/assets/3674cc3a991f3a207ddedfc608c66a641ce0c630.svg',
} as const;

# Embody Now Codebase Documentation

## Project Overview

Embody Now is a React Native application built with Expo and TypeScript. It uses Expo Router for file-based routing and follows a modular structure with reusable components and hooks.

## Directory Structure

```
src/
├── app/                 # Application routes and screens
│   ├── (auth)/          # Authentication flows
│   ├── (tabs)/          # Tabbed navigation sections
│   │   ├── org/         # Organization tabs
│   │   └── volunteer/   # Volunteer tabs
│   ├── explore.tsx      # Explore screen
│   └── index.tsx        # Root redirect
├── components/          # Reusable UI components
│   ├── ui/              # Basic UI primitives
│   │   └── collapsible.tsx
│   ├── animated-icon.tsx
│   ├── app-tabs.tsx
│   ├── custom-tab-bar.tsx
│   ├── external-link.tsx
│   ├── hint-row.tsx
│   ├── screen-background.tsx
│   ├── themed-text.tsx
│   └── themed-view.tsx
├── constants/           # Theme and configuration
│   └── theme.ts         # Colors, fonts, spacing, assets
├── hooks/               # Custom React hooks
│   ├── use-color-scheme.ts
│   ├── use-color-scheme.web.ts
│   └── use-theme.ts
└── global.css           # Global styles
```

## Key Components

### Theming System

The application uses a comprehensive theming system defined in `src/constants/theme.ts`:

#### Color Palettes

**Light Mode:**
- Text: `#000000` (black)
- Background: `#ffffff` (white)
- Background Element: `#F0F0F3` (light gray)
- Background Selected: `#E0E1E6` (lighter gray)
- Text Secondary: `#60646C` (medium gray)

**Dark Mode:**
- Text: `#ffffff` (white)
- Background: `#000000` (black)
- Background Element: `#212225` (dark gray)
- Background Selected: `#2E3135` (slightly lighter dark gray)
- Text Secondary: `#B0B4BA` (light gray)

#### Brand Colors (EmbodyColors)
- Primary: `#C8A23D` (gold)
- Primary Light: `#FFE27D` (lighter gold)
- Primary Lighter: `#FFE553` (lightest gold)
- Primary Background: `#FFFADE` (pale yellow)
- Primary Background Alt: `#F9F0BF` (very pale yellow)
- Dark: `#2A2A2A` (dark gray)
- White: `#FFFFFF`
- Black: `#000000`
- Orange: `#FF8D28`
- Blue: `#0088FF`
- Gray: `#A6A9B3`
- Tab Bar Background: `#1A1A1A` (very dark)
- Tab Bar Active: `#F6E47E` (yellow)

#### Additional Design Tokens
- **Fonts**: Platform-specific font configurations (system UI fonts for iOS/web fallbacks)
- **Spacing**: Consistent spacing scale (half: 2, one: 4, two: 8, three: 16, four: 24, five: 32, six: 64)
- **EmbodyAssets**: Asset URLs served from local MCP server (localhost:3845)

### UI Components

#### Basic Primitives (`src/components/ui/`)

- **Collapsible**: Expandable/collapsible section with animated icon

#### Shared Components

- **ThemedText/TextView**: Components that automatically adapt to theme
- **AnimatedIcon**: Animated icon component with web/platform variants
- **AppTabs**: Main tab navigation implementation
- **CustomTabBar**: Custom styled tab bar
- **ScreenBackground**: Reusable background component
- **HintRow**: Row with hint text pattern
- **ExternalLink**: Component for handling external links

### Routing

The application uses Expo Router with file-based routing:

- **Root (`src/app/index.tsx`)**: Redirects to splash screen
- **Authentication Flow**: Located in `src/app/(auth)/`
  - Splash screen → Choose role → Registration → Sign up
- **Tab Navigation**: Located in `src/app/(tabs)/`
  - Organization tabs: Profile, Gigs, Requests, etc.
  - Volunteer tabs: Profile, My Gigs, Wallet, etc.
- **Explore Screen**: `src/app/explore.tsx`

### State Management

The application uses React's built-in state management with hooks:

- **use-theme.ts**: Custom hook for accessing current theme
- **use-color-scheme.ts**: Platform-specific color scheme detection

### Styling

- Uses StyleSheet from React Native for component styling
- Global CSS in `src/global.css` for web-specific styles
- Responsive design considerations for different platforms

## Development Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npx expo start
   ```

3. Available scripts:
   - `npm start`: Start Expo dev server
   - `npm android`: Run on Android
   - `npm ios`: Run on iOS
   - `npm web`: Run in web browser
   - `npm run reset-project`: Reset to blank project state
   - `npm run lint`: Run ESLint

## Technology Stack

- **Framework**: React Native with Expo
- **Routing**: Expo Router (file-based)
- **Language**: TypeScript
- **UI Components**: React Native core + custom components
- **Animations**: React Native Reanimated
- **Icons**: Expo Symbols
- **Images**: Expo Image
- **State**: React hooks (useState, useEffect, custom hooks)
- **Styling**: StyleSheet + CSS (for web)

## Platform Support

The application targets multiple platforms:
- iOS
- Android
- Web

Platform-specific files use extensions like `.web.ts` or `.web.tsx` for web-specific implementations.

## Asset Management

Assets are served from a local MCP server running on localhost:3845, as defined in the `EmbodyAssets` object in `src/constants/theme.ts`. This allows for dynamic asset loading during development.
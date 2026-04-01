import React from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { EmbodyAssets } from '@/constants/theme';

interface ScreenBackgroundProps {
  children: React.ReactNode;
  style?: object;
}

export function ScreenBackground({ children, style }: ScreenBackgroundProps) {
  return (
    <ImageBackground
      source={require('@/assets/images/bg_role.png')}
      style={[styles.bg, style]}
      resizeMode="cover"
      // Cream fallback while image loads or if MCP server is unavailable
      imageStyle={styles.bgImage}
    >
      {children}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: '#FFFDE7',
  },
  bgImage: {
    opacity: 1,
  },
});

import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { EmbodyAssets } from '@/constants/theme';

export default function SplashScreen() {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={1}
      onPress={() => router.push('/(auth)/onboarding-1')}
    >
      {/* Dark gradient background */}
      <View style={styles.bg} />

      {/* Golden glow at bottom */}
      <View style={styles.bottomGlow} />

      {/* Centered logo */}
      <Image
        source={{ uri: EmbodyAssets.logoDark }}
        style={styles.logo}
        contentFit="contain"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#060606',
  },
  bottomGlow: {
    position: 'absolute',
    bottom: -80,
    left: -80,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(200, 162, 61, 0.18)',
  },
  logo: {
    width: 260,
    height: 65,
  },
});

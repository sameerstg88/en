import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View, ImageBackground } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmbodyColors } from '@/constants/theme';

export default function Onboarding1() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ImageBackground
      source={require('@/assets/images/onboarding1.png')}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={[styles.sheet, { paddingBottom: insets.bottom + 20 }]}>
        <View style={styles.content}>
          <Text style={styles.title}>Make an impact. Connect with causes that matter.</Text>
          <Text style={styles.subtitle}>
            Discover local volunteer opportunities, check in easily, and earn rewards for your time.
          </Text>
        </View>

        <View style={styles.dots}>
          <View style={[styles.dot, styles.activeDot]} />
          <View style={[styles.dot, styles.inactiveDot]} />
          <View style={[styles.dot, styles.inactiveDot]} />
        </View>

        <TouchableOpacity 
          style={styles.button} 
          activeOpacity={0.85}
          onPress={() => router.push('/(auth)/onboarding-2')}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 24,
    paddingTop: 36,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
  content: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: EmbodyColors.dark,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    color: EmbodyColors.darkMid,
    textAlign: 'center',
    lineHeight: 24,
  },
  dots: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 32,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  activeDot: {
    backgroundColor: EmbodyColors.primary,
  },
  inactiveDot: {
    backgroundColor: EmbodyColors.primary,
    opacity: 0.4,
  },
  button: {
    width: '100%',
    height: 54,
    borderRadius: 27,
    backgroundColor: EmbodyColors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
});

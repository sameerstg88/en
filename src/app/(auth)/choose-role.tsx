import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenBackground } from '@/components/screen-background';
import { EmbodyAssets, EmbodyColors } from '@/constants/theme';

export default function ChooseRoleScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleRole = (role: 'volunteer' | 'organization') => {
    router.push({ pathname: '/(auth)/sign-up', params: { role } });
  };

  return (
    <ScreenBackground>
      <View style={[styles.container, { paddingTop: insets.top + 20 }]}>
        {/* Logo */}
        <Image
          source={require('@/assets/images/logo.png')}
          style={styles.logo}
          contentFit="contain"
        />

        {/* Header text */}
        <View style={styles.header}>
          <Text style={styles.title}>Join the cause</Text>
          <Text style={styles.subtitle}>
            Lend a hand as a volunteer or organize projects.{'\n'}Choose your role to start.
          </Text>
        </View>

        {/* Role cards */}
        <View style={styles.cards}>
          {/* Volunteer card */}
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => handleRole('volunteer')}
          >
            <Image
              source={require('@/assets/images/volunteer_role.png')}
              style={styles.cardImage}
              contentFit="cover"
            />
            <View style={styles.cardLabel}>
              <Text style={styles.cardLabelText}>Volunteer</Text>
            </View>
          </TouchableOpacity>

          {/* Organization card */}
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => handleRole('organization')}
          >
            <Image
              source={require('@/assets/images/org_role.png')}
              style={styles.cardImage}
              contentFit="cover"
            />
            <View style={styles.cardLabel}>
              <Text style={styles.cardLabelText}>Organization</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  logo: {
    width: 163,
    height: 40,
    marginBottom: 18,
  },
  header: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
    gap: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: EmbodyColors.dark,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    color: EmbodyColors.darkMid,
    textAlign: 'center',
    lineHeight: 24,
  },
  cards: {
    width: '100%',
    gap: 16,
  },
  card: {
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: EmbodyColors.primaryLight,
  },
  cardImage: {
    width: '100%',
    height: 250,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  cardLabel: {
    height: 60,
    backgroundColor: 'rgba(249, 240, 191, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardLabelText: {
    fontSize: 16,
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
});

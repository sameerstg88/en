import { View, Text, StyleSheet } from 'react-native';
import { ScreenBackground } from '@/components/screen-background';
import { EmbodyColors } from '@/constants/theme';

export default function OrgCreateGigScreen() {
  return (
    <ScreenBackground>
      <View style={styles.center}>
        <Text style={styles.text}>Create Gig</Text>
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 20, fontWeight: '600', color: EmbodyColors.dark },
});

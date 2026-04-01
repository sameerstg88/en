import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenBackground } from '@/components/screen-background';
import { EmbodyColors } from '@/constants/theme';

const UPLOAD_ICON = 'http://localhost:3845/assets/d15aad215594b12e2e475c6c449d55e42251b5a3.svg';
const LOCATION_ICON = 'http://localhost:3845/assets/95094261ef7c4065bbccbb0800a2350e712c2854.svg';

export default function RegisterStep2Screen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { role } = useLocalSearchParams<{ role?: string }>();

  const [location, setLocation] = useState('601 Congress Ave, Austin');
  const [bio, setBio] = useState('');

  const handleSubmit = () => {
    if (role === 'org') {
      router.replace('/(tabs)/org');
    } else {
      router.replace('/(tabs)/volunteer');
    }
  };

  return (
    <ScreenBackground>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 10, paddingBottom: 100 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Progress bar */}
        <View style={styles.progressRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backArrow}>‹</Text>
          </TouchableOpacity>
          <View style={styles.progressBars}>
            <View style={[styles.progressBar, styles.progressBarFilled]} />
            <View style={[styles.progressBar, styles.progressBarFilled]} />
          </View>
          <Text style={styles.progressLabel}>2/2</Text>
        </View>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Complete your profile</Text>
          <Text style={styles.subtitle}>Just a few more details to personalize profile</Text>
        </View>

        {/* Location field */}
        <View style={styles.fieldWrapper}>
          <View style={styles.labelBg}>
            <Text style={styles.label}>Location</Text>
          </View>
          <View style={styles.inputBox}>
            <TextInput
              style={styles.input}
              value={location}
              onChangeText={setLocation}
              placeholder="Enter your city"
              placeholderTextColor={EmbodyColors.darkLight}
            />
            <Image source={{ uri: LOCATION_ICON }} style={styles.inputIcon} contentFit="contain" />
          </View>
        </View>

        {/* Profile picture upload */}
        <View style={styles.uploadWrapper}>
          <View style={styles.labelBg}>
            <Text style={styles.label}>Profile Picture</Text>
          </View>
          <View style={styles.uploadBox}>
            <TouchableOpacity style={styles.uploadBtn} activeOpacity={0.7}>
              <View style={styles.uploadIconBox}>
                <Text style={styles.uploadArrow}>↑</Text>
              </View>
              <Text style={styles.uploadText}>Upload Image (jpg, png)</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Short bio */}
        <View style={styles.bioWrapper}>
          <View style={styles.labelBg}>
            <Text style={styles.label}>
              Short Bio <Text style={styles.optional}>(optional)</Text>
            </Text>
          </View>
          <View style={styles.bioBox}>
            <TextInput
              style={styles.bioInput}
              value={bio}
              onChangeText={setBio}
              placeholder="Tell us a little about yourself..."
              placeholderTextColor={EmbodyColors.darkMid}
              multiline
              textAlignVertical="top"
            />
          </View>
        </View>
      </ScrollView>

      {/* Submit button — fixed at bottom */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} activeOpacity={0.85}>
          <Text style={styles.submitBtnText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 20,
    gap: 20,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: EmbodyColors.darkBorderFaint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 22,
    color: EmbodyColors.dark,
    lineHeight: 26,
  },
  progressBars: {
    flex: 1,
    flexDirection: 'row',
    gap: 4,
  },
  progressBar: {
    flex: 1,
    height: 6,
    borderRadius: 40,
  },
  progressBarFilled: {
    backgroundColor: EmbodyColors.primary,
  },
  progressLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: EmbodyColors.dark,
    width: 32,
    textAlign: 'right',
  },
  header: {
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
    lineHeight: 24,
    textAlign: 'center',
  },
  fieldWrapper: {
    height: 68,
  },
  labelBg: {
    position: 'absolute',
    top: 0,
    left: 24,
    zIndex: 1,
    backgroundColor: '#FFFADE',
    borderRadius: 4,
    paddingHorizontal: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    color: EmbodyColors.primary,
  },
  optional: {
    fontSize: 10,
    color: EmbodyColors.darkMid,
    fontWeight: '400',
  },
  inputBox: {
    position: 'absolute',
    top: 14,
    left: 0,
    right: 0,
    height: 54,
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: EmbodyColors.darkBorder,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  input: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    color: EmbodyColors.dark,
    height: '100%',
  },
  inputIcon: {
    width: 20,
    height: 20,
    marginLeft: 8,
  },
  uploadWrapper: {
    gap: 0,
  },
  uploadBox: {
    marginTop: 12,
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: EmbodyColors.darkBorder,
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadBtn: {
    alignItems: 'center',
    gap: 6,
  },
  uploadIconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: EmbodyColors.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: EmbodyColors.white,
  },
  uploadArrow: {
    fontSize: 20,
    color: EmbodyColors.dark,
  },
  uploadText: {
    fontSize: 12,
    fontWeight: '500',
    color: EmbodyColors.darkMid,
  },
  bioWrapper: {
    gap: 0,
  },
  bioBox: {
    marginTop: 12,
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: EmbodyColors.darkBorder,
    height: 100,
    padding: 14,
  },
  bioInput: {
    flex: 1,
    fontSize: 13,
    fontWeight: '400',
    color: EmbodyColors.dark,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  submitBtn: {
    height: 54,
    borderRadius: 20,
    backgroundColor: EmbodyColors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
});

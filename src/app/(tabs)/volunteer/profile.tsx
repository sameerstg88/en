import { useState } from 'react';
import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenBackground } from '@/components/screen-background';
import { EmbodyAssets, EmbodyColors } from '@/constants/theme';

const INTERESTS = ['Disaster Reliefs', 'Sports', 'Community Healthcare', 'Environment', 'Food and Hunger'];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const [personalOpen, setPersonalOpen] = useState(true);
  const [aboutOpen, setAboutOpen] = useState(true);

  return (
    <ScreenBackground>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconBtn}>
            <Image source={{ uri: EmbodyAssets.messageIcon }} style={styles.headerIcon} contentFit="contain" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Image source={{ uri: EmbodyAssets.notificationIcon }} style={styles.headerIcon} contentFit="contain" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 110 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Personal Info section */}
        <TouchableOpacity
          style={styles.sectionToggle}
          onPress={() => setPersonalOpen((v) => !v)}
          activeOpacity={0.7}
        >
          <Text style={styles.sectionTitle}>Personal Info</Text>
          <Text style={styles.chevron}>{personalOpen ? '⌃' : '⌄'}</Text>
        </TouchableOpacity>

        {personalOpen && (
          <View style={styles.sectionContent}>
            {/* Avatar */}
            <View style={styles.avatarWrapper}>
              <Image
                source={{ uri: EmbodyAssets.userAvatar }}
                style={styles.avatar}
                contentFit="cover"
              />
            </View>

            <ProfileField label="Name" value="Alex Smith" />
            <ProfileField label="Email" value="alexsmith21@example.com" />
            <ProfileField label="Password" value="••••••••••••••••" secureTextEntry />
            <ProfileField
              label="Location"
              value="601 Congress Ave, Austin"
              rightIcon={
                <Image source={{ uri: EmbodyAssets.locationPin }} style={styles.fieldIcon} contentFit="contain" />
              }
            />
          </View>
        )}

        {/* About You section */}
        <TouchableOpacity
          style={styles.sectionToggle}
          onPress={() => setAboutOpen((v) => !v)}
          activeOpacity={0.7}
        >
          <Text style={styles.sectionTitle}>About You</Text>
          <Text style={styles.chevron}>{aboutOpen ? '⌃' : '⌄'}</Text>
        </TouchableOpacity>

        {aboutOpen && (
          <View style={[styles.sectionContent, styles.aboutContent]}>
            <View style={styles.aboutBox}>
              <Text style={styles.aboutText}>
                Passionate about giving back and making a positive impact in my community.
              </Text>
            </View>
          </View>
        )}

        {/* Interests section */}
        <View style={styles.sectionToggle}>
          <Text style={styles.sectionTitle}>Interests</Text>
        </View>
        <View style={styles.interestsContainer}>
          {INTERESTS.map((interest) => (
            <TouchableOpacity key={interest} style={styles.interestChip} activeOpacity={0.75}>
              <Text style={styles.interestText}>{interest}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </ScreenBackground>
  );
}

function ProfileField({
  label,
  value,
  secureTextEntry,
  rightIcon,
}: {
  label: string;
  value: string;
  secureTextEntry?: boolean;
  rightIcon?: React.ReactNode;
}) {
  return (
    <View style={fieldStyles.wrapper}>
      <View style={fieldStyles.labelBg}>
        <Text style={fieldStyles.label}>{label}</Text>
      </View>
      <View style={fieldStyles.inputBox}>
        <TextInput
          style={fieldStyles.input}
          value={value}
          secureTextEntry={secureTextEntry}
          editable={false}
          placeholderTextColor={EmbodyColors.darkLight}
        />
        {rightIcon && <View style={fieldStyles.rightIcon}>{rightIcon}</View>}
      </View>
    </View>
  );
}

const fieldStyles = StyleSheet.create({
  wrapper: {
    width: '100%',
    height: 68,
    marginBottom: 4,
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
    backgroundColor: 'transparent',
  },
  input: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    color: EmbodyColors.dark,
    height: '100%',
  },
  rightIcon: {
    marginLeft: 8,
  },
});

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
    position: 'relative',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
  headerActions: {
    position: 'absolute',
    right: 20,
    bottom: 12,
    flexDirection: 'row',
    gap: 12,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 0.75,
    borderColor: EmbodyColors.darkBorderFaint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIcon: {
    width: 20,
    height: 20,
  },
  scrollContent: {
    paddingHorizontal: 20,
    gap: 4,
  },
  sectionToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: EmbodyColors.dark,
  },
  chevron: {
    fontSize: 16,
    color: EmbodyColors.dark,
  },
  sectionContent: {
    gap: 6,
    marginBottom: 8,
  },
  aboutContent: {
    marginBottom: 4,
  },
  avatarWrapper: {
    alignSelf: 'center',
    width: 80,
    height: 80,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: EmbodyColors.primary,
    marginBottom: 12,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  fieldIcon: {
    width: 20,
    height: 20,
  },
  aboutBox: {
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: EmbodyColors.darkBorder,
    padding: 16,
    minHeight: 80,
  },
  aboutText: {
    fontSize: 14,
    fontWeight: '400',
    color: EmbodyColors.darkMid,
    lineHeight: 22,
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingBottom: 8,
  },
  interestChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: EmbodyColors.primaryLight,
    borderWidth: 1,
    borderColor: EmbodyColors.primaryLight,
  },
  interestText: {
    fontSize: 13,
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
});

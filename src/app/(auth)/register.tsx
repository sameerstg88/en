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

// Registration step 1 assets from Figma
const ICONS = {
  heart: 'http://localhost:3845/assets/9aa16bcde98568c57f9ac9250298ebf8db64cc6d.svg',
  leaf: 'http://localhost:3845/assets/ee49da309a107fa232433c8742849d8aebfbd54d.svg',
  food: 'http://localhost:3845/assets/973003da118481d9fbec34b81856765615d43fc3.svg',
  ambulance: 'http://localhost:3845/assets/ea229ad9977bb297c4487d40ab85fb2606cf2035.svg',
  sport: 'http://localhost:3845/assets/602d09791e77975806169b4bad3447c43a0380a4.svg',
  education: 'http://localhost:3845/assets/c8e4beaf07c0e253e4cb40a21d9bde37d030f459.svg',
  health: 'http://localhost:3845/assets/7c1d7cd58e1ecfc8c74b04055c6ffe9e3a8bc664.svg',
  plus: 'http://localhost:3845/assets/19c2f11644b7cf0b09e8500df613c1a4d4185ddb.svg',
  tools: 'http://localhost:3845/assets/b0f4afdf919707f9e06800997f87a5d9a8e61a53.svg',
  search: 'http://localhost:3845/assets/03513762c58d3ce1d63625b52a0ab2f75f2af7c1.svg',
  cross: 'http://localhost:3845/assets/1f87082b7c0baedc08d33809a85236fc9c749771.svg',
};

const ALL_CAUSES = [
  { id: 'env', label: 'Environment', icon: ICONS.leaf },
  { id: 'food', label: 'Food and Hunger', icon: ICONS.food },
  { id: 'disaster', label: 'Disaster Reliefs', icon: ICONS.ambulance },
  { id: 'sports', label: 'Sports', icon: ICONS.sport },
  { id: 'education', label: 'Education', icon: ICONS.education },
  { id: 'health', label: 'Community Healthcare', icon: ICONS.health },
];

const INITIAL_SKILLS = ['First Aid', 'Teaching', 'Eco-Management', 'Event Management', 'Marketing Campaign'];

export default function RegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { role } = useLocalSearchParams<{ role?: string }>();

  const [selectedCauses, setSelectedCauses] = useState<string[]>(['disaster', 'sports', 'health']);
  const [skills, setSkills] = useState<string[]>(INITIAL_SKILLS);
  const [skillSearch, setSkillSearch] = useState('');

  const toggleCause = (id: string) => {
    setSelectedCauses((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const removeSkill = (skill: string) => {
    setSkills((prev) => prev.filter((s) => s !== skill));
  };

  const handleNext = () => {
    router.push({ pathname: '/(auth)/register-2', params: { role: role ?? 'volunteer' } });
  };

  return (
    <ScreenBackground>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 10, paddingBottom: 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Progress bar */}
        <View style={styles.progressRow}>
          <View style={styles.progressBars}>
            <View style={[styles.progressBar, styles.progressBarFilled]} />
            <View style={[styles.progressBar, styles.progressBarEmpty]} />
          </View>
          <Text style={styles.progressLabel}>1/2</Text>
        </View>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Tell us about yourself</Text>
          <Text style={styles.subtitle}>Help us match you with the right opportunities</Text>
        </View>

        {/* Causes section */}
        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <Image source={{ uri: ICONS.heart }} style={styles.sectionIcon} contentFit="contain" />
            <Text style={styles.sectionTitle}>What causes do you care about?</Text>
          </View>

          <View style={styles.chipsGrid}>
            {ALL_CAUSES.map((cause) => {
              const active = selectedCauses.includes(cause.id);
              return (
                <TouchableOpacity
                  key={cause.id}
                  style={[styles.chip, active && styles.chipActive]}
                  onPress={() => toggleCause(cause.id)}
                  activeOpacity={0.75}
                >
                  <Image source={{ uri: cause.icon }} style={styles.chipIcon} contentFit="contain" />
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>
                    {cause.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
            {/* Others chip */}
            <TouchableOpacity style={styles.chip} activeOpacity={0.75}>
              <Image source={{ uri: ICONS.plus }} style={styles.chipIcon} contentFit="contain" />
              <Text style={styles.chipText}>Others</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Skills section */}
        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <Image source={{ uri: ICONS.tools }} style={styles.sectionIcon} contentFit="contain" />
            <Text style={styles.sectionTitle}>
              What skills can you offer?{' '}
              <Text style={styles.optional}>(optional)</Text>
            </Text>
          </View>

          {/* Skills search */}
          <View style={styles.searchBox}>
            <Image source={{ uri: ICONS.search }} style={styles.searchIcon} contentFit="contain" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search Skills..."
              placeholderTextColor={EmbodyColors.darkMid}
              value={skillSearch}
              onChangeText={setSkillSearch}
            />
          </View>

          {/* Selected skills tags */}
          <View style={styles.skillTags}>
            {skills.map((skill) => (
              <View key={skill} style={styles.skillTag}>
                <Text style={styles.skillTagText}>{skill}</Text>
                <TouchableOpacity onPress={() => removeSkill(skill)} hitSlop={8}>
                  <Image source={{ uri: ICONS.cross }} style={styles.removeIcon} contentFit="contain" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Next button — fixed at bottom */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.85}>
          <Text style={styles.nextBtnText}>Next</Text>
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
    justifyContent: 'center',
    gap: 57,
    marginBottom: 8,
  },
  progressBars: {
    flexDirection: 'row',
    gap: 4,
  },
  progressBar: {
    width: 113,
    height: 6,
    borderRadius: 40,
  },
  progressBarFilled: {
    backgroundColor: EmbodyColors.primary,
  },
  progressBarEmpty: {
    backgroundColor: 'rgba(200, 162, 61, 0.3)',
  },
  progressLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: EmbodyColors.dark,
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
  section: {
    gap: 16,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionIcon: {
    width: 20,
    height: 20,
    flexShrink: 0,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: EmbodyColors.dark,
    flex: 1,
  },
  optional: {
    fontSize: 10,
    fontWeight: '500',
    color: EmbodyColors.darkMid,
  },
  chipsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: EmbodyColors.primaryLight,
  },
  chipActive: {
    backgroundColor: EmbodyColors.primaryLight,
    borderColor: EmbodyColors.primaryLight,
  },
  chipIcon: {
    width: 20,
    height: 20,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '500',
    color: EmbodyColors.darkMid,
  },
  chipTextActive: {
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
  searchBox: {
    height: 48,
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: EmbodyColors.darkBorder,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 12,
  },
  searchIcon: {
    width: 16,
    height: 16,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    fontWeight: '500',
    color: EmbodyColors.dark,
  },
  skillTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  skillTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FFF7C8',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  skillTagText: {
    fontSize: 12,
    fontWeight: '500',
    color: EmbodyColors.darkMid,
  },
  removeIcon: {
    width: 14,
    height: 14,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  nextBtn: {
    height: 54,
    borderRadius: 20,
    backgroundColor: EmbodyColors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
});

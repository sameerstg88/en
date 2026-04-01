import { useState } from 'react';
import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenBackground } from '@/components/screen-background';
import { EmbodyAssets, EmbodyColors } from '@/constants/theme';

type Tab = 'Accepted' | 'Pending' | 'Completed';

const GIG_DATA: Record<Tab, { org: string; title: string; location: string; tokens: string; date: string; image: string }[]> = {
  Accepted: [
    {
      org: 'Hope Foundation',
      title: 'Neighborhood Food Support Drive',
      location: 'South Congress Community Hall, 78745',
      tokens: '8 tokens',
      date: 'Tue, Nov 25th - 2:30 Pm',
      image: EmbodyAssets.gigImage1,
    },
    {
      org: 'Hope Foundation',
      title: 'Holiday Toy Sorting Drive',
      location: 'Windsor Park Community Center, 78723',
      tokens: '8 tokens',
      date: 'Tue, Nov 25th - 2:30 Pm',
      image: EmbodyAssets.gigImage2,
    },
    {
      org: 'Hope Foundation',
      title: 'Tree Planting',
      location: 'Windsor Park Community Center, 78723',
      tokens: '8 tokens',
      date: 'Tue, Nov 25th - 2:30 Pm',
      image: EmbodyAssets.gigImage3,
    },
  ],
  Pending: [],
  Completed: [],
};

const COUNTS: Record<Tab, string> = {
  Accepted: '03',
  Pending: '02',
  Completed: '04',
};

export default function MyGigsScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<Tab>('Accepted');

  return (
    <ScreenBackground>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <Text style={styles.headerTitle}>My Gigs</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconBtn}>
            <Image source={{ uri: EmbodyAssets.messageIcon }} style={styles.headerIcon} contentFit="contain" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Image source={{ uri: EmbodyAssets.notificationIcon }} style={styles.headerIcon} contentFit="contain" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Tab switcher */}
      <View style={styles.tabSwitcher}>
        {(['Accepted', 'Pending', 'Completed'] as Tab[]).map((tab, idx) => (
          <View key={tab} style={styles.tabSwitcherItem}>
            {idx > 0 && <View style={styles.tabDivider} />}
            <TouchableOpacity
              style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabBtnText, activeTab === tab && styles.tabBtnTextActive]}>
                {tab}
              </Text>
              <View style={[styles.badge, activeTab !== tab && styles.badgeInactive]}>
                <Text style={styles.badgeText}>{COUNTS[tab]}</Text>
              </View>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <ScrollView
        contentContainerStyle={[styles.list, { paddingBottom: 110 }]}
        showsVerticalScrollIndicator={false}
      >
        {GIG_DATA[activeTab].map((gig, i) => (
          <GigCard key={i} {...gig} />
        ))}
        {GIG_DATA[activeTab].length === 0 && (
          <Text style={styles.emptyText}>No {activeTab.toLowerCase()} gigs</Text>
        )}
      </ScrollView>
    </ScreenBackground>
  );
}

function GigCard({
  org,
  title,
  location,
  tokens,
  date,
  image,
}: {
  org: string;
  title: string;
  location: string;
  tokens: string;
  date: string;
  image: string;
}) {
  return (
    <View style={cardStyles.card}>
      <Image source={{ uri: image }} style={cardStyles.image} contentFit="cover" />
      <View style={cardStyles.content}>
        <Text style={cardStyles.org}>{org}</Text>
        <Text style={cardStyles.title}>{title}</Text>
        <View style={cardStyles.metaRow}>
          <Image source={{ uri: EmbodyAssets.locationPinSmall }} style={cardStyles.icon} contentFit="contain" />
          <Text style={cardStyles.metaText}>{location}</Text>
        </View>
        <View style={cardStyles.badgeRow}>
          <View style={cardStyles.badge}>
            <Image source={{ uri: EmbodyAssets.heartOutline }} style={cardStyles.badgeIcon} contentFit="contain" />
            <Text style={cardStyles.badgeText}>{tokens}</Text>
          </View>
          <View style={cardStyles.badge}>
            <Image source={{ uri: EmbodyAssets.calendarIcon }} style={cardStyles.badgeIcon} contentFit="contain" />
            <Text style={cardStyles.badgeText}>{date}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const cardStyles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 20,
    backgroundColor: '#FFFADE',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 14,
    gap: 12,
    shadowColor: EmbodyColors.dark,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 8,
    flexShrink: 0,
  },
  content: {
    flex: 1,
    gap: 5,
  },
  org: {
    fontSize: 10,
    fontWeight: '600',
    color: EmbodyColors.primary,
    lineHeight: 14,
  },
  title: {
    fontSize: 12,
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  icon: {
    width: 8,
    height: 12,
  },
  metaText: {
    fontSize: 10,
    fontWeight: '500',
    color: EmbodyColors.darkMid,
    flex: 1,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFF1CD',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  badgeIcon: {
    width: 12,
    height: 12,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '500',
    color: EmbodyColors.primary,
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
  tabSwitcher: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: 'rgba(42, 42, 42, 0.05)',
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: 'rgba(42, 42, 42, 0.05)',
    height: 40,
    overflow: 'hidden',
  },
  tabSwitcherItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabDivider: {
    width: 1,
    height: 16,
    backgroundColor: 'rgba(42, 42, 42, 0.15)',
  },
  tabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    height: 40,
    borderRadius: 10,
    paddingHorizontal: 8,
  },
  tabBtnActive: {
    backgroundColor: EmbodyColors.dark,
  },
  tabBtnText: {
    fontSize: 12,
    fontWeight: '500',
    color: EmbodyColors.darkMid,
  },
  tabBtnTextActive: {
    fontWeight: '600',
    color: EmbodyColors.white,
  },
  badge: {
    backgroundColor: EmbodyColors.orange,
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  badgeInactive: {
    backgroundColor: EmbodyColors.gray,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: EmbodyColors.white,
  },
  list: {
    paddingTop: 4,
    gap: 0,
  },
  emptyText: {
    textAlign: 'center',
    color: EmbodyColors.darkMid,
    marginTop: 40,
    fontSize: 14,
  },
});

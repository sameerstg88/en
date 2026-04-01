import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenBackground } from '@/components/screen-background';
import { EmbodyAssets, EmbodyColors } from '@/constants/theme';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <ScreenBackground>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 10, paddingBottom: 110 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <View style={styles.avatarContainer}>
              <Image
                source={{ uri: EmbodyAssets.userAvatar }}
                style={styles.avatar}
                contentFit="cover"
              />
            </View>
            <View style={styles.userText}>
              <Text style={styles.userName}>Hello, Alex</Text>
              <View style={styles.locationRow}>
                <Image source={{ uri: EmbodyAssets.locationPin }} style={styles.locationIcon} contentFit="contain" />
                <Text style={styles.locationText}>601 Congress Ave, Austin</Text>
              </View>
            </View>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.iconBtn}>
              <Image source={{ uri: EmbodyAssets.messageIcon }} style={styles.headerIcon} contentFit="contain" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Image source={{ uri: EmbodyAssets.notificationIcon }} style={styles.headerIcon} contentFit="contain" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search bar */}
        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Image source={{ uri: EmbodyAssets.searchIcon }} style={styles.searchIcon} contentFit="contain" />
            <Text style={styles.searchPlaceholder}>Search gigs, events...</Text>
          </View>
          <TouchableOpacity style={styles.filterBtn}>
            <Image source={{ uri: EmbodyAssets.filterIcon }} style={styles.filterIcon} contentFit="contain" />
          </TouchableOpacity>
        </View>

        {/* Featured event banner */}
        <View style={styles.featuredBanner}>
          <Image
            source={{ uri: EmbodyAssets.featuredBanner }}
            style={styles.bannerImage}
            contentFit="cover"
          />
          <View style={styles.bannerOverlay}>
            <Text style={styles.bannerTitle}>Give a Paw,{'\n'}Make a Difference</Text>
            <View style={styles.bannerMeta}>
              <Text style={styles.bannerMetaText}>🏠 Happy Tails</Text>
              <Text style={styles.bannerMetaSep}> | </Text>
              <Text style={styles.bannerMetaText}>Nov 30th - Dec 10th</Text>
            </View>
            <TouchableOpacity style={styles.joinBtn}>
              <Text style={styles.joinBtnText}>Join Us!</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Local Heroes Needed */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Image source={{ uri: EmbodyAssets.locationPinSmall }} style={styles.sectionIcon} contentFit="contain" />
            <Text style={styles.sectionTitle}>Local Heroes Needed</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.horizontalScroll}
          contentContainerStyle={{ paddingRight: 20 }}
        >
          <EventCard
            image={EmbodyAssets.eventCard1}
            org="Ocean Guardians'"
            title="Beach Cleanup Drive"
            tokens="5 tokens"
            location="Galveston Beach, TX"
            date="Nov 25th - 10:00 Am"
            onPress={() => router.push('/(tabs)/volunteer/event-details')}
          />
          <EventCard
            image={EmbodyAssets.eventCard2}
            org="Happy Tails Sh..."
            title="Animal Ca..."
            tokens="8 tokens"
            location="South Lam..."
            date="Nov 26th - 9:00 Am"
            onPress={() => router.push('/(tabs)/volunteer/event-details')}
          />
        </ScrollView>

        {/* Active Gigs */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionTitle}>Active Gigs</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        <ActiveGigCard
          image={EmbodyAssets.activeGig1}
          org="Hope Foundation"
          title="Neighborhood Food Support Drive"
          location="South Congress Community Hall, 78745"
          tokens="8 tokens"
          date="Tue, Nov 25th - 2:30 Pm"
        />
      </ScrollView>
    </ScreenBackground>
  );
}

function EventCard({
  image,
  org,
  title,
  tokens,
  location,
  date,
  onPress,
}: {
  image: string;
  org: string;
  title: string;
  tokens: string;
  location: string;
  date: string;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity style={eventCardStyles.card} activeOpacity={0.85} onPress={onPress}>
      <Image source={{ uri: image }} style={eventCardStyles.image} contentFit="cover" />
      <View style={eventCardStyles.content}>
        <Text style={eventCardStyles.org}>{org}</Text>
        <Text style={eventCardStyles.title}>{title}</Text>
        <View style={eventCardStyles.tokenBadge}>
          <Image source={{ uri: EmbodyAssets.heartOutline }} style={eventCardStyles.tokenIcon} contentFit="contain" />
          <Text style={eventCardStyles.tokenText}>{tokens}</Text>
        </View>
        <View style={eventCardStyles.metaRow}>
          <Image source={{ uri: EmbodyAssets.locationPinSmall }} style={eventCardStyles.metaIcon} contentFit="contain" />
          <Text style={eventCardStyles.metaText}>{location}</Text>
        </View>
        <View style={eventCardStyles.metaRow}>
          <Image source={{ uri: EmbodyAssets.calendarIcon }} style={eventCardStyles.metaIcon} contentFit="contain" />
          <Text style={eventCardStyles.metaText}>{date}</Text>
        </View>
        <TouchableOpacity style={eventCardStyles.joinBtn} onPress={onPress}>
          <Text style={eventCardStyles.joinBtnText}>Join Now</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

function ActiveGigCard({
  image,
  org,
  title,
  location,
  tokens,
  date,
}: {
  image: string;
  org: string;
  title: string;
  location: string;
  tokens: string;
  date: string;
}) {
  return (
    <View style={activeGigStyles.card}>
      <Image source={{ uri: image }} style={activeGigStyles.image} contentFit="cover" />
      <View style={activeGigStyles.content}>
        <Text style={activeGigStyles.org}>{org}</Text>
        <Text style={activeGigStyles.title}>{title}</Text>
        <View style={activeGigStyles.metaRow}>
          <Image source={{ uri: EmbodyAssets.locationPinSmall }} style={activeGigStyles.icon} contentFit="contain" />
          <Text style={activeGigStyles.metaText}>{location}</Text>
        </View>
        <View style={activeGigStyles.badgeRow}>
          <View style={activeGigStyles.badge}>
            <Image source={{ uri: EmbodyAssets.heartOutline }} style={activeGigStyles.badgeIcon} contentFit="contain" />
            <Text style={activeGigStyles.badgeText}>{tokens}</Text>
          </View>
          <View style={activeGigStyles.badge}>
            <Image source={{ uri: EmbodyAssets.calendarIcon }} style={activeGigStyles.badgeIcon} contentFit="contain" />
            <Text style={activeGigStyles.badgeText}>{date}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const activeGigStyles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 14,
    gap: 12,
    shadowColor: EmbodyColors.dark,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 8,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  org: {
    fontSize: 10,
    fontWeight: '600',
    color: EmbodyColors.primary,
  },
  title: {
    fontSize: 12,
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  icon: {
    width: 10,
    height: 12,
  },
  metaText: {
    fontSize: 10,
    fontWeight: '500',
    color: EmbodyColors.darkMid,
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

const eventCardStyles = StyleSheet.create({
  card: {
    width: 220,
    borderRadius: 16,
    backgroundColor: '#fff',
    marginLeft: 20,
    overflow: 'hidden',
    shadowColor: EmbodyColors.dark,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 4,
  },
  image: {
    width: '100%',
    height: 140,
  },
  content: {
    padding: 12,
    gap: 4,
  },
  org: {
    fontSize: 10,
    fontWeight: '600',
    color: EmbodyColors.primary,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    color: EmbodyColors.dark,
  },
  tokenBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: EmbodyColors.primaryBg,
    alignSelf: 'flex-start',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  tokenIcon: {
    width: 12,
    height: 12,
  },
  tokenText: {
    fontSize: 11,
    fontWeight: '500',
    color: EmbodyColors.primary,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaIcon: {
    width: 10,
    height: 12,
  },
  metaText: {
    fontSize: 10,
    fontWeight: '500',
    color: EmbodyColors.darkMid,
    flex: 1,
  },
  joinBtn: {
    marginTop: 4,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#147EFB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  joinBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
});

const styles = StyleSheet.create({
  scrollContent: {
    gap: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#34C759',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  userText: {
    gap: 4,
  },
  userName: {
    fontSize: 14,
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  locationIcon: {
    width: 12,
    height: 16,
  },
  locationText: {
    fontSize: 12,
    fontWeight: '500',
    color: EmbodyColors.darkMid,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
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
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  searchBar: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(42, 42, 42, 0.05)',
    borderWidth: 0.5,
    borderColor: 'rgba(42, 42, 42, 0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 8,
  },
  searchIcon: {
    width: 20,
    height: 20,
  },
  searchPlaceholder: {
    fontSize: 13,
    color: EmbodyColors.darkMid,
  },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(42, 42, 42, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterIcon: {
    width: 22,
    height: 22,
  },
  featuredBanner: {
    marginHorizontal: 20,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    height: 160,
  },
  bannerImage: {
    ...StyleSheet.absoluteFillObject,
  },
  bannerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    padding: 16,
    justifyContent: 'flex-end',
    gap: 6,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    lineHeight: 24,
  },
  bannerMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerMetaText: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.8)',
  },
  bannerMetaSep: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.4)',
  },
  joinBtn: {
    alignSelf: 'flex-start',
    backgroundColor: EmbodyColors.primaryLight,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginTop: 4,
  },
  joinBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionIcon: {
    width: 16,
    height: 18,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: EmbodyColors.dark,
  },
  viewAll: {
    fontSize: 13,
    fontWeight: '600',
    color: EmbodyColors.primary,
  },
  horizontalScroll: {
    marginBottom: 20,
  },
});

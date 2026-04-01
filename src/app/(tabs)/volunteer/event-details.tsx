import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenBackground } from '@/components/screen-background';
import { EmbodyAssets, EmbodyColors } from '@/constants/theme';

const GALLERY = [
  EmbodyAssets.eventPhoto1,
  EmbodyAssets.eventPhoto2,
  EmbodyAssets.eventPhoto3,
  EmbodyAssets.eventPhoto4,
];

const SKILLS = ['Teamwork', 'Safety Awareness', 'Event Management', 'Attention to Detail', 'Environmental'];

export default function EventDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ScreenBackground>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 110 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero image + gallery */}
        <View style={heroStyles.container}>
          <Image
            source={{ uri: EmbodyAssets.eventHero }}
            style={heroStyles.heroImage}
            contentFit="cover"
          />
          {/* Gradient overlay */}
          <View style={heroStyles.gradient} />

          {/* Header bar */}
          <View style={[heroStyles.headerBar, { top: insets.top + 10 }]}>
            <TouchableOpacity style={heroStyles.backBtn} onPress={() => router.back()}>
              <View style={heroStyles.iconBtnBlur} />
              <Image
                source={{ uri: EmbodyAssets.mapCenter }}
                style={heroStyles.backIcon}
                contentFit="contain"
              />
            </TouchableOpacity>
            <Text style={heroStyles.headerTitle}>Gig Details</Text>
            <TouchableOpacity style={heroStyles.msgBtn}>
              <View style={heroStyles.iconBtnBlur} />
              <Image
                source={{ uri: EmbodyAssets.messageIcon }}
                style={heroStyles.backIcon}
                contentFit="contain"
              />
            </TouchableOpacity>
          </View>

          {/* Side gallery */}
          <View style={heroStyles.gallery}>
            {GALLERY.map((uri, i) => (
              <TouchableOpacity key={i} style={[heroStyles.thumbBtn, i === 1 && heroStyles.thumbLarge]}>
                <Image source={{ uri }} style={StyleSheet.absoluteFillObject} contentFit="cover" />
              </TouchableOpacity>
            ))}
          </View>

          {/* Title overlay */}
          <View style={heroStyles.titleOverlay}>
            <Text style={heroStyles.eventTitle}>Beach Cleanup Drive</Text>
            <View style={heroStyles.locationRow}>
              <Image source={{ uri: EmbodyAssets.locationPin }} style={heroStyles.locationIcon} contentFit="contain" />
              <Text style={heroStyles.locationText}>Galveston Beach, TX</Text>
            </View>
            <View style={heroStyles.tokenRow}>
              <Image source={{ uri: EmbodyAssets.heartBold }} style={heroStyles.heartIcon} contentFit="contain" />
              <Text style={heroStyles.tokenText}>180 Tokens</Text>
            </View>
          </View>
        </View>

        {/* Content */}
        <View style={contentStyles.container}>
          {/* Volunteers joined */}
          <View style={contentStyles.volunteersRow}>
            <View style={contentStyles.avatarsStack}>
              {[EmbodyAssets.volunteerAvatar1, EmbodyAssets.volunteerAvatar2, EmbodyAssets.volunteerAvatar3].map(
                (uri, i) => (
                  <Image
                    key={i}
                    source={{ uri }}
                    style={[contentStyles.stackAvatar, { left: i * 24 }]}
                    contentFit="cover"
                  />
                )
              )}
            </View>
            <Text style={contentStyles.joinedText}>
              <Text style={contentStyles.joinedBold}>+108</Text> others joined the cause
            </Text>
          </View>

          <View style={contentStyles.divider} />

          {/* Date & Time */}
          <View style={contentStyles.dateTimeRow}>
            <View style={contentStyles.dateTimeItem}>
              <Image source={{ uri: EmbodyAssets.calendarIcon }} style={contentStyles.dtIcon} contentFit="contain" />
              <Text style={contentStyles.dtText}>Nov 25th' 2025</Text>
            </View>
            <View style={contentStyles.dtDivider} />
            <View style={contentStyles.dateTimeItem}>
              <Image source={{ uri: EmbodyAssets.calendarIcon }} style={contentStyles.dtIcon} contentFit="contain" />
              <Text style={contentStyles.dtText}>2:30 Pm - 4:00 Pm</Text>
            </View>
          </View>

          {/* Event Details */}
          <View style={contentStyles.section}>
            <View style={contentStyles.sectionHeader}>
              <Text style={contentStyles.sectionTitle}>Event Details</Text>
            </View>
            <Text style={contentStyles.sectionBody}>
              Join Ocean Guardians for a community beach cleanup at Galveston's shoreline. Help collect
              litter, sort recyclables, & support conservation efforts. Materials provided — just bring
              your energy!
            </Text>
          </View>

          {/* Skills */}
          <View style={contentStyles.skillsWrap}>
            {SKILLS.map((s) => (
              <View key={s} style={contentStyles.skillChip}>
                <Text style={contentStyles.skillText}>{s}</Text>
              </View>
            ))}
          </View>

          <View style={contentStyles.divider} />

          {/* Organizer */}
          <View style={contentStyles.sectionHeader}>
            <Text style={contentStyles.sectionTitle}>Ocean Guardians</Text>
          </View>

          <View style={contentStyles.divider} />

          {/* Map widget */}
          <View style={contentStyles.mapWidget}>
            <Image source={{ uri: EmbodyAssets.mapBg }} style={StyleSheet.absoluteFillObject} contentFit="cover" />
            {/* Map pin */}
            <View style={contentStyles.mapPin}>
              <Image source={{ uri: EmbodyAssets.locationPin }} style={contentStyles.mapPinIcon} contentFit="contain" />
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Join Now CTA */}
      <View style={[ctaStyles.container, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity style={ctaStyles.btn}>
          <Text style={ctaStyles.btnText}>Join Now</Text>
        </TouchableOpacity>
      </View>
    </ScreenBackground>
  );
}

const heroStyles = StyleSheet.create({
  container: {
    height: 474,
    position: 'relative',
    overflow: 'hidden',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 2,
  },
  heroImage: {
    ...StyleSheet.absoluteFillObject,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    // Simulated gradient with two overlapping views isn't needed - the image handles it
  },
  headerBar: {
    position: 'absolute',
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  msgBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnBlur: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(44,44,44,0.3)',
    borderRadius: 10,
    borderWidth: 0.75,
    borderColor: 'rgba(44,44,44,0.5)',
  },
  backIcon: {
    width: 20,
    height: 20,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: EmbodyColors.white,
  },
  gallery: {
    position: 'absolute',
    right: 20,
    top: 134,
    width: 80,
    gap: 12,
    alignItems: 'center',
  },
  thumbBtn: {
    width: 60,
    height: 60,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: EmbodyColors.white,
    overflow: 'hidden',
  },
  thumbLarge: {
    width: 80,
    height: 80,
    borderRadius: 20,
    borderWidth: 4,
  },
  titleOverlay: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    width: 262,
    gap: 10,
  },
  eventTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: EmbodyColors.white,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationIcon: {
    width: 18,
    height: 18,
    tintColor: EmbodyColors.white,
  },
  locationText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.5)',
  },
  tokenRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  heartIcon: {
    width: 22,
    height: 22,
  },
  tokenText: {
    fontSize: 16,
    fontWeight: '500',
    color: EmbodyColors.white,
  },
});

const contentStyles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 16,
  },
  volunteersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatarsStack: {
    width: 88,
    height: 40,
    position: 'relative',
    flexShrink: 0,
  },
  stackAvatar: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: EmbodyColors.primaryLighter,
  },
  joinedText: {
    fontSize: 14,
    color: 'rgba(42,42,42,0.5)',
    flex: 1,
  },
  joinedBold: {
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(42,42,42,0.1)',
  },
  dateTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dateTimeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dtIcon: {
    width: 18,
    height: 18,
  },
  dtText: {
    fontSize: 13,
    fontWeight: '600',
    color: EmbodyColors.primary,
  },
  dtDivider: {
    width: 1,
    height: 18,
    backgroundColor: 'rgba(42,42,42,0.2)',
    marginHorizontal: 4,
  },
  section: {
    gap: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: EmbodyColors.dark,
  },
  sectionBody: {
    fontSize: 12,
    color: 'rgba(42,42,42,0.5)',
    lineHeight: 18,
  },
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    backgroundColor: '#FFF7C8',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  skillText: {
    fontSize: 12,
    color: 'rgba(42,42,42,0.5)',
    fontWeight: '500',
  },
  mapWidget: {
    height: 200,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: EmbodyColors.primaryBg,
  },
  mapPin: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    marginLeft: -14,
    marginTop: -28,
    width: 28,
    height: 28,
    backgroundColor: EmbodyColors.orange,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: EmbodyColors.white,
  },
  mapPinIcon: {
    width: 16,
    height: 16,
    tintColor: EmbodyColors.white,
  },
});

const ctaStyles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: 'transparent',
  },
  btn: {
    height: 54,
    borderRadius: 20,
    backgroundColor: EmbodyColors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontSize: 16,
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
});

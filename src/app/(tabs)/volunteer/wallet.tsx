import { useState } from 'react';
import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenBackground } from '@/components/screen-background';
import { EmbodyAssets, EmbodyColors } from '@/constants/theme';

type WalletTab = 'Transactions' | 'Claim Rewards';

type Transaction = {
  title: string;
  date: string;
  amount: string;
  positive: boolean;
  type: 'gig' | 'reward';
};

const TRANSACTIONS: Transaction[] = [
  { title: 'Beach Cleanup Drive', date: "Mar 09' 2026", amount: '180', positive: true, type: 'gig' },
  { title: 'Wellness Boost Redemption', date: "Mar 09' 2026", amount: '10', positive: false, type: 'reward' },
  { title: 'Amazon Purchase', date: "Mar 09' 2026", amount: '80', positive: false, type: 'reward' },
  { title: 'Holiday Toy Sorting Drive', date: "Mar 09' 2026", amount: '330', positive: true, type: 'gig' },
  { title: 'Volunteer Meetup Ticket', date: "Mar 09' 2026", amount: '80', positive: false, type: 'reward' },
  { title: 'Tree Planting', date: "Mar 09' 2026", amount: '330', positive: true, type: 'gig' },
];

type Voucher = {
  image: string;
  logo: string;
  brand: string;
  tagline: string;
  tokens: number;
};

const VOUCHERS: Voucher[] = [
  {
    image: EmbodyAssets.voucherStarbucks,
    logo: EmbodyAssets.logoStarbucks,
    brand: 'Starbucks Coffee Voucher',
    tagline: 'Enjoy a coffee after volunteering!',
    tokens: 50,
  },
  {
    image: EmbodyAssets.voucherNike,
    logo: EmbodyAssets.logoNike,
    brand: 'Nike Voucher',
    tagline: 'Grab 20% off your next purchase!',
    tokens: 50,
  },
  {
    image: EmbodyAssets.voucherHM,
    logo: EmbodyAssets.logoHM,
    brand: 'H&M Discount Voucher',
    tagline: 'Enjoy 20% off your favorite styles!',
    tokens: 50,
  },
];

export default function WalletScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<WalletTab>('Transactions');

  return (
    <ScreenBackground>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <Text style={styles.headerTitle}>Wallet</Text>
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
        {/* Token cards */}
        <View style={styles.tokenCards}>
          {/* Earned tokens */}
          <View style={[styles.tokenCard, styles.tokenCardGold]}>
            <View style={styles.tokenCardContent}>
              <View style={styles.tokenLabelRow}>
                <Image source={{ uri: EmbodyAssets.heartSmall }} style={styles.tokenLabelIcon} contentFit="contain" />
                <Text style={styles.tokenLabel}>Earned Tokens</Text>
              </View>
              <Text style={styles.tokenAmount}>1240</Text>
            </View>
          </View>

          {/* Redeemed tokens */}
          <View style={[styles.tokenCard, styles.tokenCardOutline]}>
            <View style={styles.tokenCardContent}>
              <View style={styles.tokenLabelRow}>
                <Image source={{ uri: EmbodyAssets.redeemIcon }} style={styles.tokenLabelIcon} contentFit="contain" />
                <Text style={styles.tokenLabel}>Redeemed Tokens</Text>
              </View>
              <Text style={[styles.tokenAmount, styles.tokenAmountGold]}>350</Text>
            </View>
            <Image
              source={{ uri: EmbodyAssets.redeemIcon }}
              style={styles.redeemBgIcon}
              contentFit="contain"
            />
          </View>
        </View>

        {/* Tab switcher */}
        <View style={styles.tabSwitcher}>
          {(['Transactions', 'Claim Rewards'] as WalletTab[]).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabBtnText, activeTab === tab && styles.tabBtnTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {activeTab === 'Transactions' ? (
          <>
            {/* History header */}
            <View style={styles.historyHeader}>
              <Text style={styles.historyTitle}>History</Text>
              <TouchableOpacity style={styles.monthSelector}>
                <Text style={styles.monthText}>Month</Text>
                <Text style={styles.monthArrow}>▾</Text>
              </TouchableOpacity>
            </View>

            {/* Transaction list */}
            <View style={styles.transactionList}>
              {TRANSACTIONS.map((tx, i) => (
                <View key={i}>
                  <TransactionRow tx={tx} />
                  {i < TRANSACTIONS.length - 1 && <View style={styles.divider} />}
                </View>
              ))}
            </View>
          </>
        ) : (
          <ClaimRewardsTab />
        )}
      </ScrollView>
    </ScreenBackground>
  );
}

function ClaimRewardsTab() {
  return (
    <View style={rewardStyles.container}>
      {/* In-app perks */}
      <Text style={rewardStyles.sectionTitle}>In-app perks</Text>
      <View style={rewardStyles.couponCard}>
        <Image source={{ uri: EmbodyAssets.couponBg }} style={StyleSheet.absoluteFillObject} contentFit="cover" />
        <View style={rewardStyles.couponTop}>
          <Image source={{ uri: EmbodyAssets.starIcon }} style={rewardStyles.starIcon} contentFit="contain" />
          <View style={rewardStyles.couponLogoRow}>
            <Image source={{ uri: EmbodyAssets.logoDark }} style={rewardStyles.couponLogo} contentFit="contain" />
            <View style={rewardStyles.couponTextBlock}>
              <Text style={rewardStyles.couponTitle}>Next Gig Token Boost</Text>
              <View style={rewardStyles.couponCostRow}>
                <Text style={rewardStyles.couponCostLabel}>Cost: </Text>
                <Image source={{ uri: EmbodyAssets.heartBold }} style={rewardStyles.couponHeartIcon} contentFit="contain" />
                <Text style={rewardStyles.couponCostValue}>10 Tokens</Text>
              </View>
            </View>
          </View>
        </View>
        <View style={rewardStyles.couponBottom}>
          <Text style={rewardStyles.couponDesc}>
            Earn <Text style={rewardStyles.couponDescBold}>1.5× Heart Tokens</Text> on your next gig! Valid for <Text style={rewardStyles.couponDescItalic}>24 hours</Text>.{' '}
            <Text style={rewardStyles.couponLink}>*Terms & conditions</Text>
          </Text>
          <TouchableOpacity style={rewardStyles.redeemBtn}>
            <Text style={rewardStyles.redeemBtnText}>Redeem</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Partner vouchers */}
      <Text style={[rewardStyles.sectionTitle, { marginTop: 20 }]}>Partner vouchers</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={rewardStyles.voucherScroll}
      >
        {VOUCHERS.map((v, i) => (
          <VoucherCard key={i} voucher={v} />
        ))}
      </ScrollView>
    </View>
  );
}

function VoucherCard({ voucher }: { voucher: Voucher }) {
  return (
    <View style={voucherStyles.card}>
      {/* Background photo */}
      <Image source={{ uri: voucher.image }} style={voucherStyles.bg} contentFit="cover" />
      {/* Bottom ticket section */}
      <View style={voucherStyles.ticket}>
        <View style={voucherStyles.ticketRow}>
          <Image source={{ uri: voucher.logo }} style={voucherStyles.logo} contentFit="cover" />
          <View style={voucherStyles.ticketText}>
            <Text style={voucherStyles.brand} numberOfLines={1}>{voucher.brand}</Text>
            <Text style={voucherStyles.tagline} numberOfLines={1}>{voucher.tagline}</Text>
          </View>
        </View>
        <View style={voucherStyles.divider} />
        <View style={voucherStyles.ticketFooter}>
          <View style={voucherStyles.tokenRow}>
            <Image source={{ uri: EmbodyAssets.heartBold }} style={voucherStyles.heartIcon} contentFit="contain" />
            <Text style={voucherStyles.tokenText}>{voucher.tokens} tokens</Text>
          </View>
          <TouchableOpacity>
            <Text style={voucherStyles.redeemText}>Redeem</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

function TransactionRow({ tx }: { tx: Transaction }) {
  const icon = tx.type === 'gig' ? EmbodyAssets.heartSmall : EmbodyAssets.giftIcon;
  return (
    <View style={txStyles.row}>
      <View style={txStyles.iconBox}>
        <Image source={{ uri: icon }} style={txStyles.icon} contentFit="contain" />
      </View>
      <View style={txStyles.info}>
        <Text style={txStyles.title}>{tx.title}</Text>
        <Text style={txStyles.date}>{tx.date}</Text>
      </View>
      <View style={txStyles.amountRow}>
        <Image
          source={{ uri: tx.positive ? EmbodyAssets.plusIcon : EmbodyAssets.minusIcon }}
          style={txStyles.signIcon}
          contentFit="contain"
        />
        <Text style={txStyles.amount}>{tx.amount}</Text>
        <Image source={{ uri: EmbodyAssets.heartBold }} style={txStyles.heartIcon} contentFit="contain" />
      </View>
    </View>
  );
}

const voucherStyles = StyleSheet.create({
  card: {
    width: 220,
    height: 212,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 12,
  },
  bg: {
    ...StyleSheet.absoluteFillObject,
  },
  ticket: {
    position: 'absolute',
    bottom: 0,
    left: 8,
    right: 8,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    padding: 10,
    gap: 8,
  },
  ticketRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logo: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e1e4ea',
    flexShrink: 0,
  },
  ticketText: {
    flex: 1,
    gap: 2,
  },
  brand: {
    fontSize: 11,
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
  tagline: {
    fontSize: 9,
    color: 'rgba(42,42,42,0.8)',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(42,42,42,0.1)',
    marginVertical: 2,
  },
  ticketFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tokenRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  heartIcon: {
    width: 14,
    height: 14,
  },
  tokenText: {
    fontSize: 10,
    color: EmbodyColors.dark,
    fontWeight: '500',
  },
  redeemText: {
    fontSize: 11,
    fontWeight: '600',
    color: EmbodyColors.orange,
  },
});

const rewardStyles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: EmbodyColors.dark,
    marginBottom: 12,
  },
  couponCard: {
    borderRadius: 20,
    overflow: 'hidden',
    height: 171,
    shadowColor: EmbodyColors.dark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  couponTop: {
    flex: 1,
    padding: 16,
    gap: 4,
  },
  starIcon: {
    width: 20,
    height: 20,
    marginBottom: 4,
  },
  couponLogoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  couponLogo: {
    width: 40,
    height: 40,
    flexShrink: 0,
  },
  couponTextBlock: {
    flex: 1,
    gap: 4,
  },
  couponTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: EmbodyColors.white,
  },
  couponCostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  couponCostLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
  },
  couponHeartIcon: {
    width: 12,
    height: 12,
  },
  couponCostValue: {
    fontSize: 11,
    color: EmbodyColors.white,
  },
  couponBottom: {
    backgroundColor: '#f2f6ff',
    padding: 12,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    gap: 8,
  },
  couponDesc: {
    fontSize: 11,
    color: 'rgba(42,42,42,0.7)',
    lineHeight: 17,
  },
  couponDescBold: {
    fontWeight: '600',
  },
  couponDescItalic: {
    fontStyle: 'italic',
  },
  couponLink: {
    color: '#3c0eb9',
  },
  redeemBtn: {
    backgroundColor: '#f2f6ff',
    borderWidth: 1,
    borderColor: '#c7daff',
    borderRadius: 10,
    paddingVertical: 6,
    alignItems: 'center',
  },
  redeemBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: EmbodyColors.orange,
  },
  voucherScroll: {
    paddingRight: 20,
  },
});

const txStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    gap: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: EmbodyColors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  icon: {
    width: 24,
    height: 24,
  },
  info: {
    flex: 1,
    gap: 6,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(42, 42, 42, 0.8)',
  },
  date: {
    fontSize: 12,
    fontWeight: '500',
    color: EmbodyColors.darkMid,
    letterSpacing: 0.24,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  signIcon: {
    width: 12,
    height: 12,
  },
  amount: {
    fontSize: 16,
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
  heartIcon: {
    width: 20,
    height: 20,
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
    gap: 0,
  },
  tokenCards: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  tokenCard: {
    flex: 1,
    height: 100,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  tokenCardGold: {
    backgroundColor: EmbodyColors.primaryLight,
  },
  tokenCardOutline: {
    borderWidth: 1,
    borderColor: EmbodyColors.primaryLight,
    backgroundColor: 'transparent',
  },
  tokenCardContent: {
    position: 'absolute',
    left: 16,
    top: 16,
    gap: 7,
  },
  tokenLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tokenLabelIcon: {
    width: 16,
    height: 16,
  },
  tokenLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: 'rgba(42, 42, 42, 0.8)',
  },
  tokenAmount: {
    fontSize: 30,
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
  tokenAmountGold: {
    color: EmbodyColors.primary,
  },
  redeemBgIcon: {
    position: 'absolute',
    right: 8,
    top: 14,
    width: 80,
    height: 80,
    opacity: 0.3,
  },
  tabSwitcher: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: 'rgba(42, 42, 42, 0.05)',
    borderRadius: 10,
    height: 40,
    overflow: 'hidden',
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    borderRadius: 10,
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
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 4,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: EmbodyColors.dark,
  },
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  monthText: {
    fontSize: 12,
    fontWeight: '600',
    color: EmbodyColors.primary,
  },
  monthArrow: {
    fontSize: 12,
    color: EmbodyColors.primary,
  },
  transactionList: {
    paddingTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(42, 42, 42, 0.08)',
    marginHorizontal: 20,
  },
});

import { Tabs } from 'expo-router';
import CustomTabBar from '@/components/custom-tab-bar';

export default function VolunteerTabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="my-gigs" options={{ title: 'My Gigs' }} />
      <Tabs.Screen name="wallet" options={{ title: 'Wallet' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
      <Tabs.Screen name="event-details" options={{ title: 'Event Details', href: null }} />
    </Tabs>
  );
}

import { Tabs } from 'expo-router';

export default function OrgTabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="gigs" options={{ title: 'Gigs' }} />
      <Tabs.Screen name="create-gig" options={{ title: 'Create Gig' }} />
      <Tabs.Screen name="requests" options={{ title: 'Requests' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}

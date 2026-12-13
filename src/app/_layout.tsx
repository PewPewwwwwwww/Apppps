import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index"  options={{  title: 'Home' }} ></Stack.Screen>
      <Stack.Screen name="profile" options={{ title: 'My Profile'}} />
      <Stack.Screen name="login" options={{ title: 'Sign In' }} />
    </Stack>
  );
}

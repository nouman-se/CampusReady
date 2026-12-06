
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#142B4A',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Choose Role',
        }}
      />

      <Stack.Screen
        name="login"
        options={{
          title: 'Sign In',
        }}
      />

      <Stack.Screen
        name="offices"
        options={{
          title: 'Office Directory',
        }}
      />

      <Stack.Screen
        name="office/[id]"
        options={{
          title: 'Office Details',
        }}
      />

      <Stack.Screen
        name="token"
        options={{
          title: 'My Token',
        }}
      />

      <Stack.Screen
        name="staff"
        options={{
          title: 'Staff Dashboard',
        }}
      />

      <Stack.Screen
        name="queue"
        options={{
          title: 'Queue Management',
        }}
      />

      <Stack.Screen
        name="professor"
        options={{
          title: 'Professor Dashboard',
        }}
      />
    </Stack>
  );
}

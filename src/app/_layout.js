import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1E6FD9',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Meus Lugares' }} />
      <Stack.Screen name="camera" options={{ title: 'Câmera' }} />
      <Stack.Screen name="localizacao" options={{ title: 'Localização' }} />
      <Stack.Screen name="lugares" options={{ title: 'Mapa dos lugares' }} />
      <Stack.Screen name="novo" options={{ title: 'Novo lugar' }} />
    </Stack>
  );
}

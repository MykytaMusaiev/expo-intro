import { Stack } from "expo-router";
import { Platform, StatusBar } from 'react-native';

export default function RootLayout() {
  const androidStatusBarHeight = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) : 0;

  return <Stack>
    <Stack.Screen
      name="index"
      options={{ title: "Home" }}
    />
    <Stack.Screen
      name="PokemonDetails"
      options={{
        title: "Pokemon Details",
        headerBackButtonDisplayMode: "minimal",
      }} />
  </Stack>;
}

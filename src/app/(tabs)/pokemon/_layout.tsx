import { Stack } from "expo-router";

const PokemonLayout = () => (
  <Stack screenOptions={{ headerShown: false }}>
    <Stack.Screen name="index" />
    <Stack.Screen name="[name]" />
  </Stack>
);

export default PokemonLayout;

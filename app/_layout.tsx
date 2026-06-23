import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="detalhes"
        options={{ title: "Detalhes do Deputado" }}
      />
    </Stack>
  );
}
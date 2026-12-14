import { DependenciesScope } from "@/_core/dependencies";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <DependenciesScope>
      <Stack screenOptions={{ headerTransparent: false }}>
        <Stack.Screen name="index" options={{ title: "Shop" }} />
        <Stack.Screen name="cart" options={{ title: "Cart" }} />
      </Stack>
    </DependenciesScope>
  );
}

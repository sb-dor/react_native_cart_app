import { dataSource } from "@/_core/database/database";
import { DependenciesScope } from "@/_core/dependencies";
import { CartScope } from "@/cart/components/cart_scope";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <DependenciesScope>
      <CartScope>
        <Stack screenOptions={{ headerTransparent: false }}>
          <Stack.Screen name="index" options={{ title: "Shop" }} />
          <Stack.Screen name="cart" options={{ title: "Cart" }} />
        </Stack>
      </CartScope>
    </DependenciesScope>
  );
}

import { dataSource, openDatabase } from "@/_core/database/database";
import { Dependencies } from "@/_core/dependencies";
import { DependenciesScope } from "@/_core/dependencies_scope";
import { CartScope } from "@/cart/components/cart_scope";
import { CartRepositoryImpl } from "@/cart/data/cart_repository";
import { ProductRepositoryImpl } from "@/shop/data/products_repository";
import { Stack } from "expo-router";

// The frame of the app: opens the database, shares the cart, and defines the two screens.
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

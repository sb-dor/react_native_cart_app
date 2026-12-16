import { dataSource, openDatabase } from "@/_core/database/database";
import { Dependencies } from "@/_core/dependencies";
import { DependenciesScopeComponent } from "@/_core/dependencies_scope";
import { CartScope } from "@/cart/components/cart_scope";
import { CartRepositoryImpl } from "@/cart/data/cart_repository";
import { ProductRepositoryImpl } from "@/shop/data/products_repository";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <DependenciesScopeComponent>
      <CartScope>
        <Stack screenOptions={{ headerTransparent: false }}>
          <Stack.Screen name="index" options={{ title: "Shop" }} />
          <Stack.Screen name="cart" options={{ title: "Cart" }} />
        </Stack>
      </CartScope>
    </DependenciesScopeComponent>
  );
}

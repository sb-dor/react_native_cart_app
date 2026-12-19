import { router } from "expo-router";
import {
  ActivityIndicator,
  Button,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useProductsController } from "../controllers/products_controller";
import { StateStatus } from "@/_core/state_status";
import { useCartController } from "@/cart/controllers/cart_controller";
import { useCart } from "@/cart/components/cart_scope";
import { useDependencies } from "@/_core/dependencies_scope";
import ProductComponent from "./product_component";

// Shop screen: loads and lists the products, each with an Add button, plus Go To Cart.
export default function ShopScreen() {
  const { productsRepository } = useDependencies();
  const { status, products, load } = useProductsController(productsRepository);
  const { cart, add, remove } = useCart();

  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Products</Text>

      {status === StateStatus.processing && <ActivityIndicator />}
      {status === StateStatus.error && (
        <Button title="Try again" onPress={load} />
      )}

      {/* {products.map((product) => (
        <View style={styles.card} key={product.id}>
          <View style={styles.textColumn}>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.price}>{product.price}$</Text>
          </View>
          <Button title="Add" onPress={() => add(product)} />
        </View>
      ))} */}

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductComponent product={item} onAdd={add}></ProductComponent>
        )}
      />

      <Button
        title={`Go To Cart: ${cart.cartItems.length}`}
        onPress={() => router.push("/cart")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  textColumn: {
    flexDirection: "column", // Default in React Native, shown here for clarity
    justifyContent: "space-between",
    alignSelf: "stretch", // Makes the column stretch to the full height of the card
  },
  name: {
    fontSize: 18,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
  },
});

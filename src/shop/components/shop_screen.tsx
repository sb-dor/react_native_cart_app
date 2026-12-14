import { useDependencies } from "@/_core/dependencies";
import { router } from "expo-router";
import {
  ActivityIndicator,
  Button,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useProductsController } from "../controllers/products_controller";
import { StateStatus } from "@/_core/state_status";

export default function ShopScreen() {
  const { productsRepository } = useDependencies();
  const { status, products, load } = useProductsController(productsRepository);

  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Products</Text>

      {status === StateStatus.processing && <ActivityIndicator />}
      {status === StateStatus.error && (
        <Button title="Try again" onPress={load} />
      )}

      {products.map((product) => (
        <View style={styles.card} key={product.id}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>{product.price}</Text>
        </View>
      ))}

      <Button title="Go to cart" onPress={() => router.push("/cart")} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
  },
  name: {
    fontSize: 18,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
  },
});

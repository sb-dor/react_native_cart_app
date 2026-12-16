import { Text, View, StyleSheet, Button } from "react-native";
import { useCartController } from "../controllers/cart_controller";
import { useCart } from "./cart_scope";

// Cart screen: lists the cart items, each with - and + buttons.
export default function CartScreen() {
  const { cart, increment, decrement } = useCart();

  return (
    <View style={styles.screen}>
      <Text style={{ marginBottom: 10 }}>
        This is the cart: {cart.cartItems.length}
      </Text>

      {cart.cartItems.map((cartItem) => (
        <View style={styles.card} key={cartItem.id}>
          <Text>{cartItem.product.name}</Text>
          <View style={styles.buttonsStyles}>
            <Button title={"-"} onPress={() => decrement(cartItem)}></Button>
            <Text>{cartItem.qty}</Text>
            <Button title={"+"} onPress={() => increment(cartItem)}></Button>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    padding: 10,
  },
  card: {
    borderWidth: 1,
    borderColor: "#8ca2a2",
    marginBottom: 10,
    padding: 10,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  buttonsStyles: {
    flexDirection: "row",
    justifyContent: "center",
  },
});

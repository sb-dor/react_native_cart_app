import { Text, View } from "react-native";
import { useCartController } from "../controllers/cart_controller";

export default function CartScreen() {
  const {cart, add} = useCartController()

  return (
    <View>
      <Text>This is the cart</Text>
    </View>
  );
}

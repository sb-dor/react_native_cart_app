import { Button, StyleSheet, Text, View } from "react-native";
import { Product } from "../../products/models/product";

type ProductComponentProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductComponent({
  product,
  onAdd,
}: ProductComponentProps) {
  return (
    <View style={styles.card}>
      <View style={styles.textColumn}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{product.price}$</Text>
      </View>
      <Button title="Add" onPress={() => onAdd(product)} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  textColumn: {
    justifyContent: "space-between",
    alignSelf: "stretch",
  },
  name: { fontSize: 18 },
  price: { fontSize: 18, fontWeight: "bold" },
});

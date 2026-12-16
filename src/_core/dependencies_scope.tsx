import { CartRepositoryImpl } from "@/cart/data/cart_repository";
import { ProductRepositoryImpl } from "@/shop/data/products_repository";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { openDatabase } from "./database/database";
import { Dependencies } from "./dependencies";

// Opens the database, builds Dependencies, and only then shows the app.
export function DependenciesScopeComponent({
  children,
}: {
  children: ReactNode;
}) {
  const [dependencies, setDependencies] = useState<Dependencies | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    openDatabase()
      .then((db) => {
        if (cancelled) return;
        setDependencies(
          new Dependencies({
            db,
            productsRepository: new ProductRepositoryImpl(),
            cartRepository: new CartRepositoryImpl({ db }),
          }),
        );
      })
      .catch((e) => {
        if (!cancelled) setError(String(e));
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (error !== null) {
    return (
      <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
        <Text>Could not open the database: {error}</Text>
      </View>
    );
  }

  if (dependencies === null) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <DependenciesScope dependencies={dependencies}>
      {children}
    </DependenciesScope>
  );
}

const DependenciesContext = createContext<Dependencies | null>(null);

function DependenciesScope({
  dependencies,
  children,
}: {
  dependencies: Dependencies;
  children: ReactNode;
}) {
  return (
    <DependenciesContext value={dependencies}>{children}</DependenciesContext>
  );
}

export function useDependencies() {
  const value = useContext(DependenciesContext);
  if (value == null) throw new Error("Dependencies were not found");
  return value;
}

import {
  IProductsRepository,
  ProductRepositoryImpl,
} from "@/shop/data/products_repository";
import { createContext, ReactNode, useContext } from "react";

type Dependencies = {
  productsRepository: IProductsRepository;
};

const dependencies: Dependencies = {
  productsRepository: new ProductRepositoryImpl(),
};

const DependenciesContext = createContext<Dependencies | null>(null);

export function DependenciesScope({ children }: { children: ReactNode }) {
  return (
    <DependenciesContext value={dependencies}>{children}</DependenciesContext>
  );
}

export function useDependencies() {
  const value = useContext(DependenciesContext);
  if (value == null) throw new Error("Dependencies were not found");
  return value;
}

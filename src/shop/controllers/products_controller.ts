import { useCallback, useEffect, useState } from "react";
import { IProductsRepository } from "../data/products_repository";
import { StateStatus } from "@/_core/state_status";
import { Product } from "../models/product";

type ProductsState = {
  status: StateStatus.processing | StateStatus.error | StateStatus.successfull;
  products: Product[];
};

export function productsController(productsRepository: IProductsRepository) {
  const [state, setState] = useState<ProductsState>({
    status: StateStatus.processing,
    products: [],
  });

  const load = useCallback(async () => {
    setState((old) => ({ ...old, status: StateStatus.processing }));
    try {
      const products = await productsRepository.products();
      setState({ status: StateStatus.successfull, products });
    } catch {
      setState((old) => ({ ...old, status: StateStatus.error }));
    }
  }, [productsController]);

  // run load() when the screen first appears
  useEffect(() => {
    load();
  }, [load]);

  return { ...state, load };
}

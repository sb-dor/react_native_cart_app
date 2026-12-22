import { StateStatus } from "@/_core/state_status";
import { useCallback, useEffect, useState } from "react";
import { IProductsRepository } from "../data/products_repository";
import { Product } from "../models/product";

// What the products screen needs: the loading status and the list of products.
type ProductsState = {
  status:
    | StateStatus.idle
    | StateStatus.processing
    | StateStatus.error
    | StateStatus.successfull;
  products: Product[];
};

/**
 * Loads the products and keeps the screen's state.
 *
 * Hook: a function starting with "use" (the name is required).
 * useState: a value that redraws the screen when it changes.
 * useCallback: keeps `load` the same between redraws.
 * useEffect: calls `load` when the screen first appears.
 */
export function useProductsController(productsRepository: IProductsRepository) {
  const [state, setState] = useState<ProductsState>({
    status: StateStatus.idle,
    products: [],
  });

  // Loads the products from the repository and updates the status.
  const load = useCallback(async () => {
    if (state.status == StateStatus.processing) return;

    setState((old) => ({ ...old, status: StateStatus.processing }));

    try {
      const products = await productsRepository.products();
      setState({ status: StateStatus.successfull, products });
    } catch {
      setState((old) => ({ ...old, status: StateStatus.error }));
    }
  }, [productsRepository]);

  // run load() when the screen first appears
  useEffect(() => {
    load();
  }, [load]);

  return { ...state, load };
}

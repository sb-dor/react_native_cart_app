import { StateStatus } from "@/_core/state_status";
import { IProductCreationRepository } from "../data/product_creation_repository";
import { useCallback, useState } from "react";

type ProductCreationControllerType = {
  productCreationRepository: IProductCreationRepository;
};

type ProductCreationState = {
  status:
    | StateStatus.idle
    | StateStatus.processing
    | StateStatus.error
    | StateStatus.successfull;
};

export function useProductCreationController({
  productCreationRepository,
}: ProductCreationControllerType) {
  const [state, setState] = useState<ProductCreationState>({
    status: StateStatus.idle,
  });

  const save = useCallback(async () => {
    if (state.status === StateStatus.processing) return;

    setState((old) => ({ ...old, status: StateStatus.processing }));

    try {
    } catch (error) {}
  }, [productCreationRepository]);
}

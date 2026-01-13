import type { RootState } from "./index";

export const saveState = (state: RootState) => {
  try {
    const serializedState = JSON.stringify(state.products.products);
    localStorage.setItem('shopping-list-products', serializedState);
  } catch (err) {
    console.error("Erro ao salvar no localStorage", err);
  }
};

export const loadState = () => {
  try {
    const serializedState = localStorage.getItem('shopping-list-products');
    if (serializedState === null) return [];
    return JSON.parse(serializedState);
  } catch (err) {
    return [];
  }
};
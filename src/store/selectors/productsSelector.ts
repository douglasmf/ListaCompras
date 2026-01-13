import {createSelector} from '@reduxjs/toolkit'; 
import type {Product} from '../../types/product';
import type {RootState} from '../index';

const selectProducts = (state: RootState) => state.products.products;

export const selectAllProducts = createSelector([selectProducts], (products: Product[]) => products);

const selectSearchTerm = (_: RootState, searchTerm: string) => searchTerm

// Selector para filtrar produtos baseado na busca
export const selectFilteredProducts = createSelector(
  [selectProducts, selectSearchTerm],
  (products, searchTerm) => {
    if (!products) return [];
    if (!searchTerm || searchTerm.trim() === '') return products;
    return products.filter(p => 
      p.nome.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
);

// Selector para calcular o valor total automaticamente
export const selectTotalValue = createSelector(
  [selectProducts],
  (products) => products.reduce((acc, curr) => acc + (curr.valor * curr.qtd), 0)
);

// Selector para o produto que está sendo editado
export const selectEditProduct = (state: RootState) => state.products.editProduct;
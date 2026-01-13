import {createSlice, type PayloadAction} from '@reduxjs/toolkit'
import type { Product } from '../../types/product'
import { loadState } from '../localStorage'; 

interface ProductState{
    products: Product[]
    editProduct: Product | null
    searchTerm: string
}

const initialState:ProductState = {
    products: loadState(),
    editProduct: null,
    searchTerm: ''

}

export const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers:{
        add: {
        reducer: (state, action: PayloadAction<Product>) => {
            state.products.unshift(action.payload);
        },
        // O 'prepare' intercepta a action e adiciona o ID antes de chegar no reducer
        prepare: (nome: string, qtd: number, valor: number) => {
            return {
            payload: {
                id: Date.now(), // Gera o ID aqui
                nome,
                qtd,
                valor
            }
            };
        }
        },
        initialEdit: (state, action:PayloadAction<Product>) => {
            state.editProduct = action.payload
        },
        saveEdit: (state, action: PayloadAction<Product>) => {
            const index = state.products.findIndex(prod => prod.id === action.payload.id)
            if (index === -1) return
            state.products[index] = action.payload
            state.editProduct = null
        },
        remove : (state,action:PayloadAction<Product>) => {
            state.products = state.products.filter(prod => prod.id !== action.payload.id)
        },
        setSearchTerm: (state, action: PayloadAction<string>) => {
            state.searchTerm = action.payload
        },
        cancelEdit: (state) => {
            state.editProduct = null
        }

    }
})


export const {add, initialEdit, saveEdit, remove,setSearchTerm,cancelEdit} = productSlice.actions
export default productSlice.reducer
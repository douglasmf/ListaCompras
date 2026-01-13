import {configureStore  } from '@reduxjs/toolkit'
import productReducer from './slices/productSlice'
import { saveState } from './localStorage';

export const store = configureStore({
    reducer:{
        products: productReducer
    }
})

store.subscribe(() => {
    saveState(store.getState());
});
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
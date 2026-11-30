import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './features/cartSlice';

const saveCartMiddleware = store => next => action => {

    const result = next(action);

    const cartItems = store.getState().cart.cartItems;

    localStorage.setItem(
        'cartItems',
        JSON.stringify(cartItems)
    );

    return result;
};

export const store = configureStore({
    reducer: {
        cart: cartReducer
    },
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware().concat(saveCartMiddleware)
});
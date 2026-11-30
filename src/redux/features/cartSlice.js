import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    cartItems: JSON.parse(localStorage.getItem('cartItems')) || []
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,

    reducers: {

        // Add product
        addToCart: (state, action) => {

            const product = action.payload;

            const existingProduct = state.cartItems.find(
                item => item.id === product.id
            );

            if (existingProduct) {
                existingProduct.quantity += product.quantity || 1;
            } else {
                state.cartItems.push({
                    ...product,
                    quantity: product.quantity || 1
                });
            }
        },

        // Remove product
        removeFromCart: (state, action) => {

            state.cartItems = state.cartItems.filter(
                item => item.id !== action.payload
            );
        },

        // Update quantity
        updateQuantity: (state, action) => {

            const { id, quantity } = action.payload;

            if (quantity < 1) return;

            const product = state.cartItems.find(
                item => item.id === id
            );

            if (product) {
                product.quantity = quantity;
            }
        },

        // Clear cart
        clearCart: (state) => {
            state.cartItems = [];
        }
    }
});

export const {
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
} = cartSlice.actions;

export default cartSlice.reducer;
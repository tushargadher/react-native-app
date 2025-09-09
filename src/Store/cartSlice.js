import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: [],
    },
    reducers: {
        addToCart: (state, action) => {
            const item = action.payload;
            const existingItem = state.items.find(i => i.id === item.id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({ ...item, quantity: 1 });
            }
        },
        removeFromCart: (state, action) => {
            state.items = state.items.filter(i => i.id !== action.payload);
        },
        increaseQuantity: (state, action) => {
            const itemToUpdate = state.items.find(item => item.id === action.payload);
            if (itemToUpdate) {
                itemToUpdate.quantity += 1;
            }
        },
        decreaseQuantity: (state, action) => {
            const itemToUpdate = state.items.find(item => item.id === action.payload);
            if (itemToUpdate && itemToUpdate.quantity > 1) {
                itemToUpdate.quantity -= 1;
            }
        },
        clearCart: (state) => {
            state.items = [];
        },
    },
});

export const { addToCart, removeFromCart, clearCart, decreaseQuantity, increaseQuantity } = cartSlice.actions;
export default cartSlice.reducer;

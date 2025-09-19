import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import commonReducer from './commonSlice';

const store = configureStore({
    reducer: {
        common: commonReducer,
        cart: cartReducer,
    },
});

export default store;

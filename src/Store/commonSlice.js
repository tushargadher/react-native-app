import { createSlice } from '@reduxjs/toolkit';
const LightTheme = {
    background: "#fff",
    text: "#000",
    primary: "#007AFF",
    card: "#f8f8f8"
};

const DarkTheme = {
    background: "#383838ff",
    text: "#fff",
    primary: "#007AFF",
    card: "#5f5f5fff"
};
const commonSlice = createSlice({
    name: 'common',
    initialState: {
        darkMode: false,
        theme: LightTheme
    },
    reducers: {
        toggleDarkMode: (state) => {
            state.darkMode = !state.darkMode
            state.theme = state.darkMode ? DarkTheme : LightTheme;
        },
    },
});

export const { toggleDarkMode } = commonSlice.actions;
export default commonSlice.reducer;

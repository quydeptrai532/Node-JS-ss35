import { createSlice } from "@reduxjs/toolkit";

interface LanguageState {
    value: "en" | "vi";
}

const initialState: LanguageState = {
    value: "en", // mặc định tiếng Anh
};

const languageSlice = createSlice({
    name: "language",
    initialState,
    reducers: {
        toggleLanguage(state) {
            state.value = state.value === "en" ? "vi" : "en";
        },
        setEnglish(state) {
            state.value = "en";
        },
        setVietnamese(state) {
            state.value = "vi";
        },
    },
});

export const { toggleLanguage, setEnglish, setVietnamese } = languageSlice.actions;
export const languageReducer = languageSlice.reducer;

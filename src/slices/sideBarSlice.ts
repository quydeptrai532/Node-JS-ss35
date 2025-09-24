import { createSlice } from "@reduxjs/toolkit";

interface SidebarState {
    collapsed: boolean;
}

const initialState: SidebarState = {
    collapsed: false,
};

const sidebarSlice = createSlice({
    name: "sidebar",
    initialState,
    reducers: {
        toggleSidebar(state) {
            state.collapsed = !state.collapsed;
        },
        collapse(state) {
            state.collapsed = true;
        },
        expand(state) {
            state.collapsed = false;
        },
    },
});

export const { toggleSidebar, collapse, expand } = sidebarSlice.actions;
export const sideBarReducer = sidebarSlice.reducer;

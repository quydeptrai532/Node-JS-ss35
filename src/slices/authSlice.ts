import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface User {
    id: number;
    userName: string;
    email: string;
    password: string;
}

interface AuthState {
    currentUser: User | null;
    users: User[];
}

const initialState: AuthState = {
    currentUser: null,
    users: [
        { id: 1, userName: "quydz", email: "quydz@gmail.com", password: "123456" },
        { id: 2, userName: "admin", email: "admin@gmail.com", password: "admin" },
        { id: 3, userName: "user", email: "user@gmail.com", password: "user123" },
    ],
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login: (
            state,
            action: PayloadAction<{ email: string; password: string }>
        ) => {
            const { email, password } = action.payload;
            const user = state.users.find(
                (u) => u.email === email && u.password === password
            );
            if (user) {
                state.currentUser = user;
            } else {
                state.currentUser = null;
            }
        },
        logout: (state) => {
            state.currentUser = null;
        },
    },
});

export const { login, logout } = authSlice.actions;
export const authReducer = authSlice.reducer;

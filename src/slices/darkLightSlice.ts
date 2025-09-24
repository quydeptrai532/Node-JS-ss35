import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    value: ""
}

const darkLightSlice = createSlice({
    name: "darkLight",
    initialState,
    reducers:
    {
        black(state) {
            state.value = "black"
        },
        white(state) {
            state.value = "white"
        }
    }
})

export const darkLightReducer = darkLightSlice.reducer
export const { black, white } = darkLightSlice.actions
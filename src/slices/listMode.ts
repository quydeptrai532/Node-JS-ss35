import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    value: "row"
}
const listModeSlice = createSlice({
    name: "listMode",
    initialState,
    reducers: {
        row(state) {
            state.value = "row"
        },
        column(state) {
            state.value = "column"
        }
    }
})

export const listModeReducer = listModeSlice.reducer
export const { row, column } = listModeSlice.actions
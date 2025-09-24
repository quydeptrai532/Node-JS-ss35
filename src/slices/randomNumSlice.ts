import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    value: 0
}
const n = 10
const randomNumSlice = createSlice({
    name: "randomNum",
    initialState,
    reducers: {
        random(state) {
            state.value = Math.floor(Math.random() * n)
        }
    }
})

export default randomNumSlice.reducer
export const { random } = randomNumSlice.actions

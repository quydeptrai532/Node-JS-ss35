import { createSlice } from "@reduxjs/toolkit"
interface User {
    id: number,
    name: string,
    isFavor: boolean
}
const initialState: User[] = [
    {
        id: 1,
        name: "quydz",
        isFavor: true
    },
    {
        id: 2,
        name: "quydz2",
        isFavor: false
    },
    {
        id: 3,
        name: "quydz3",
        isFavor: true
    }
]

const listFavorSlice = createSlice({
    name: "favor",
    initialState,
    reducers: {

    }
})

export const listFavorReducer = listFavorSlice.reducer

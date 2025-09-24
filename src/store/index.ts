import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "../slices/conterSlice"
import randomNUmSlice from "../slices/randomNumSlice"
import { darkLightReducer } from "../slices/darkLightSlice";
import { listModeReducer } from "../slices/listMode";
import { sideBarReducer } from "../slices/sideBarSlice";
import { languageReducer } from "../slices/languageSlice";
import { listFavorReducer } from "../slices/listFavorUser";
import { authReducer } from "../slices/authSlice";

//Nơi lưu trữ dữ liệu tập trung cho toàn dự án
const store = configureStore({
    reducer: {
        counter: counterSlice,
        random: randomNUmSlice,
        darkLight: darkLightReducer,
        listMode: listModeReducer,
        sideBar: sideBarReducer,
        language: languageReducer,
        favor: listFavorReducer,
        auth: authReducer,
    }
})
//đinh nghĩa type cho toàn bộ state
export default store
export type RootState = ReturnType<typeof store.getState>;

//định nghĩa type cho dispatch

export type AppDispatch = typeof store.dispatch
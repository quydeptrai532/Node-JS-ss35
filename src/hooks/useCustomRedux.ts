import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store";

// Custom hook thay vì sử dụng useDispatch và useSelector
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
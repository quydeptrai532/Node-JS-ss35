import { decrease, increase, reset } from "../../slices/conterSlice"
import { useAppDispatch, useAppSelector } from "../../hooks/useCustomRedux"

export default function Counter() {
    const { value } = useAppSelector((state) => state.counter)
    const dispatch = useAppDispatch()
    const handleIncrease = () => {
        dispatch(increase())
    }
    const handleDecrease = () => {
        dispatch(decrease())
    }
    const handleReset = () => {
        dispatch(reset())
    }
    return (
        <div>
            <h2>{value}</h2> <br />
            <button onClick={handleIncrease}>+</button>
            <button onClick={handleDecrease}>-</button>
            <button onClick={handleReset}>reset</button>
        </div>
    )
}

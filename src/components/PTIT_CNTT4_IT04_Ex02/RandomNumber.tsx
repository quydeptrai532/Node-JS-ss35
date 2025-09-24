import { useAppDispatch, useAppSelector } from "../../hooks/useCustomRedux"
import { random } from "../../slices/randomNumSlice"

export default function RandomNumber() {
    const { value } = useAppSelector((state) => state.random)
    const disPatch = useAppDispatch()
    const handleRamdon = () => {
        disPatch(random())
    }
    return (
        <div>
            <h1>List Number[{value}]</h1>
            <button onClick={handleRamdon}>RandomNumber</button>
        </div>
    )
}

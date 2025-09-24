import { useAppDispatch, useAppSelector } from "../../hooks/useCustomRedux"
import { black, white } from "../../slices/darkLightSlice"

export default function DarkLight() {
    const { value } = useAppSelector((state) => state.darkLight)
    console.log(value)
    const disPatch = useAppDispatch()
    const handleClick = () => {
        if (value === "white" || value === "") {
            disPatch(black())
        }
        else {
            disPatch(white())
        }
    }
    console.log(value)
    return (
        <div style={{ backgroundColor: value, height: 1000, width: 1000 }}>
            <button onClick={handleClick}>{value}++</button>
        </div>
    )
}

import { useAppDispatch, useAppSelector } from "../../hooks/useCustomRedux"
import { column, row } from "../../slices/listMode"

export default function ListMode() {
    const { value } = useAppSelector((state) => state.listMode)
    const disPatch = useAppDispatch()
    const handleClick = () => {
        if (value === "row" || value === "") {
            disPatch(column())
        }
        else {
            disPatch(row())
        }
    }
    return (
        <div>
            <button onClick={handleClick}>{value === "" ? "row" : value}</button>
            <div style={{ display: "flex", flexDirection: value === "" ? "row" : value }}>
                <button>1</button>
                <button>2</button>
                <button>3</button>
                <button>4</button>
            </div>
        </div>
    )
}

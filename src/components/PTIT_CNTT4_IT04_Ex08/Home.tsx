import { useAppDispatch, useAppSelector } from "../../hooks/useCustomRedux";
import { logout } from "../../slices/authSlice";
import { useNavigate } from "react-router-dom";

export default function Home() {
    const user = useAppSelector((state) => state.auth.currentUser);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    if (!user) {
        return <p>Bạn chưa đăng nhập</p>;
    }

    return (
        <div style={{ textAlign: "center", marginTop: 50 }}>
            <h2>Trang chủ</h2>
            <p>Xin chào: <strong>{user.userName}</strong></p>
            <p>Email: {user.email}</p>
            <button onClick={handleLogout}>Đăng xuất</button>
        </div>
    );
}

import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/useCustomRedux";
import { login } from "../../slices/authSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const currentUser = useAppSelector((state) => state.auth.currentUser);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(login({ email, password }));
        if (currentUser) {
            navigate("/");
        } else {
            alert("Sai email hoặc mật khẩu!");
        }
    };

    return (
        <div style={{ textAlign: "center", marginTop: 50 }}>
            <h2>Đăng nhập</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <input
                        type="email"
                        placeholder="Nhập email..."
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div>
                    <input
                        type="password"
                        placeholder="Nhập mật khẩu..."
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button type="submit">Đăng nhập</button>
            </form>
        </div>
    );
}

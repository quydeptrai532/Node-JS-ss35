import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./components/PTIT_CNTT4_IT04_Ex08/Home";
import Login from "./components/PTIT_CNTT4_IT04_Ex08/Login";
import { useAppSelector } from "./hooks/useCustomRedux";

function App() {
  const user = useAppSelector((state) => state.auth.currentUser);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

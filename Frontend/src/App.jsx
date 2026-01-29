import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import Header from "./components/Header";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("accessToken");

  // Nếu không có token, chuyển hướng (Navigate) về trang login
  if (!token) {
    return <Navigate to="/login" />;
  }

  // Nếu có token, cho phép hiển thị nội dung bên trong (children)
  return (
    <>
      <Header />
      {children}
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Trang Login công khai */}
        <Route path="/login" element={<LoginPage />} />

        {/* Trang Register công khai */}
        <Route path="/register" element={<RegisterPage />} />

        {/* Trang Chủ được bảo vệ bởi PrivateRoute */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <HomePage />
            </PrivateRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  SafetyOutlined,
  UserOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import "./Header.css";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Xác định nút hiển thị dựa trên trang hiện tại
  const isLoginPage = location.pathname === "/login";
  const isRegisterPage = location.pathname === "/register";
  const isHomePage = location.pathname === "/";

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    navigate("/login");
  };

  const menuItems = [
    { path: "/", label: "Dashboard" },
    { path: "/scans", label: "Scans" },
    { path: "/targets", label: "Mục tiêu" },
    { path: "/reports", label: "Báo cáo" },
    { path: "/settings", label: "Cài đặt" },
  ];

  return (
    <header className="app-header">
      <div className="header-logo" onClick={() => navigate("/")}>
        <SafetyOutlined className="logo-icon" />
        <span className="logo-text">SECURITY SCANNER</span>
      </div>

      {isHomePage && (
        <>
          <nav className="header-nav">
            {menuItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.path);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <div className="user-menu">
              <div className="user-avatar">
                <UserOutlined />
              </div>
            </div>
            <button
              className="header-button logout-button"
              onClick={handleLogout}
            >
              <LogoutOutlined /> Đăng xuất
            </button>
          </div>
        </>
      )}

      {!isHomePage && (
        <div className="header-actions">
          {isLoginPage && (
            <button
              className="header-button"
              onClick={() => navigate("/register")}
            >
              Đăng ký
            </button>
          )}
          {isRegisterPage && (
            <button
              className="header-button"
              onClick={() => navigate("/login")}
            >
              Đăng nhập
            </button>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;

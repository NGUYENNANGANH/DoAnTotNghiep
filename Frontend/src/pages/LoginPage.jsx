import React, { useState } from "react";
import { Form, Input, Button, message } from "antd";
import {
  MailOutlined,
  LockOutlined,
  SafetyOutlined,
  LoginOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
  CheckOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import authApi from "../api/authApi";
import Header from "../components/Header";
import "./LoginPage.css";

const LoginPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const res = await authApi.login(values);
      localStorage.setItem("accessToken", res.data.token);
      message.success("Đăng nhập thành công");
      navigate("/");
    } catch {
      message.error("Email hoặc mật khẩu không đúng");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Header />
      {/* Main Card */}
      <div className="login-card">
        {/* Header Section */}
        <div className="login-header">
          <div className="login-logo">
            <SafetyOutlined />
          </div>
          <div className="login-title-wrapper">
            <h1 className="login-title">Security Scanner</h1>
            <p className="login-subtitle">
              Nhập thông tin đăng nhập để truy cập bảng điều khiển bảo mật
            </p>
          </div>
        </div>

        {/* Form Section */}
        <Form
          layout="vertical"
          onFinish={onFinish}
          className="login-form"
          requiredMark={false}
        >
          {/* Email Field */}
          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <Form.Item
              name="email"
              rules={[
                { required: true, message: "Vui lòng nhập email" },
                { type: "email", message: "Email không hợp lệ" },
              ]}
            >
              <Input
                id="email"
                prefix={<MailOutlined />}
                placeholder="ten@congty.com"
                autoComplete="email"
              />
            </Form.Item>
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Mật khẩu
            </label>
            <Form.Item
              name="password"
              rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}
            >
              <Input
                id="password"
                type={passwordVisible ? "text" : "password"}
                prefix={<LockOutlined />}
                suffix={
                  passwordVisible ? (
                    <EyeOutlined onClick={() => setPasswordVisible(false)} />
                  ) : (
                    <EyeInvisibleOutlined
                      onClick={() => setPasswordVisible(true)}
                    />
                  )
                }
                placeholder="Nhập mật khẩu của bạn"
                autoComplete="current-password"
              />
            </Form.Item>
          </div>

          {/* Options Row */}
          <div className="login-options">
            <label
              className="custom-checkbox-wrapper"
              onClick={() => setRememberMe(!rememberMe)}
            >
              <div className={`custom-checkbox ${rememberMe ? "checked" : ""}`}>
                {rememberMe && <CheckOutlined className="check-icon" />}
              </div>
              <span className="checkbox-text">Ghi nhớ đăng nhập</span>
            </label>
            <span
              className="forgot-link"
              onClick={() => navigate("/forgot-password")}
            >
              Quên mật khẩu?
            </span>
          </div>

          {/* Submit Button */}
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            className="submit-button"
          >
            ĐĂNG NHẬP
          </Button>
        </Form>

        {/* Divider */}
        <div className="login-divider">
          <div className="divider-line"></div>
          <span className="divider-text">Truy Cập Hệ Thống</span>
          <div className="divider-line"></div>
        </div>

        {/* Register Link */}
        <div className="register-section">
          <p className="register-text">
            Chưa có tài khoản?
            <span
              className="register-link"
              onClick={() => navigate("/register")}
            >
              Đăng ký ngay
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

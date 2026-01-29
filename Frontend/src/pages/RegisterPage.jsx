import React, { useState } from "react";
import { Form, Input, Button, message } from "antd";
import {
  MailOutlined,
  LockOutlined,
  UserOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
  CheckOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import authApi from "../api/authApi";
import Header from "../components/Header";
import "./RegisterPage.css";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const onFinish = async (values) => {
    if (!agreedToTerms) {
      message.error("Vui lòng đồng ý với các điều khoản và bảo mật");
      return;
    }

    setLoading(true);
    try {
      // Map dữ liệu sang format PascalCase mà server yêu cầu
      const registerData = {
        FullName: values.name,
        Username: values.username,
        Email: values.email,
        Password: values.password,
      };

      console.log("Dữ liệu gửi đi:", registerData);
      const response = await authApi.register(registerData);
      console.log("Phản hồi từ server:", response);
      message.success("Đăng ký thành công!");
      navigate("/login");
    } catch (error) {
      console.error("Lỗi chi tiết:", error);
      console.error("Response data:", error.response?.data);
      console.error("Validation errors:", error.response?.data?.errors);
      console.error("Status:", error.response?.status);

      // Xử lý thông báo lỗi từ server
      let errorMsg = "Đăng ký thất bại. Vui lòng thử lại";

      if (error.response?.data?.errors) {
        // Lấy lỗi validation đầu tiên
        const errors = error.response.data.errors;
        const firstErrorKey = Object.keys(errors)[0];
        const firstError = errors[firstErrorKey];

        if (Array.isArray(firstError) && firstError.length > 0) {
          errorMsg = firstError[0];
        }
      } else if (error.response?.data?.message) {
        errorMsg = error.response.data.message;
      } else if (error.response?.data?.title) {
        errorMsg = error.response.data.title;
      }

      message.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <Header />
      {/* Main Card */}
      <div className="register-card">
        {/* Header Section */}
        <div className="register-header">
          <div className="register-logo">
            <UserOutlined />
          </div>
          <div className="register-title-wrapper">
            <h1 className="register-title">Đăng ký tài khoản</h1>
            <p className="register-subtitle">
              Tham gia hệ thống quét bảo mật hàng đầu
            </p>
          </div>
        </div>

        {/* Form Section */}
        <Form
          layout="vertical"
          onFinish={onFinish}
          className="register-form"
          requiredMark={false}
        >
          {/* Name Field */}
          <div className="form-group">
            <label className="form-label" htmlFor="name">
              Họ và tên
            </label>
            <Form.Item
              name="name"
              rules={[
                { required: true, message: "Vui lòng nhập họ và tên" },
                {
                  pattern: /^[a-zA-ZÀ-ỹ\s]+$/,
                  message: "Họ và tên chỉ chứa chữ cái và khoảng trắng",
                },
                {
                  pattern: /\s/,
                  message: "Họ và tên phải có khoảng trắng (VD: Nguyễn Văn A)",
                },
                { min: 5, message: "Họ và tên phải có ít nhất 5 ký tự" },
              ]}
            >
              <Input
                id="name"
                prefix={<UserOutlined />}
                placeholder="Nguyễn Văn A"
                autoComplete="name"
              />
            </Form.Item>
          </div>

          {/* Username Field */}
          <div className="form-group">
            <label className="form-label" htmlFor="username">
              Tên đăng nhập
            </label>
            <Form.Item
              name="username"
              rules={[
                { required: true, message: "Vui lòng nhập tên đăng nhập" },
                { min: 3, message: "Tên đăng nhập phải có ít nhất 3 ký tự" },
                {
                  pattern: /^[a-zA-Z0-9_]+$/,
                  message: "Tên đăng nhập chỉ chứa chữ, số và gạch dưới",
                },
              ]}
            >
              <Input
                id="username"
                prefix={<UserOutlined />}
                placeholder="username123"
                autoComplete="username"
              />
            </Form.Item>
          </div>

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
                placeholder="name@company.com"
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
              rules={[
                { required: true, message: "Vui lòng nhập mật khẩu" },
                { min: 6, message: "Mật khẩu phải có ít nhất 6 ký tự" },
              ]}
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
                placeholder="••••••••"
                autoComplete="new-password"
              />
            </Form.Item>
          </div>

          {/* Terms Checkbox */}
          <div className="terms-row">
            <label
              className="custom-checkbox-wrapper"
              onClick={() => setAgreedToTerms(!agreedToTerms)}
            >
              <div
                className={`custom-checkbox ${agreedToTerms ? "checked" : ""}`}
              >
                {agreedToTerms && <CheckOutlined className="check-icon" />}
              </div>
              <span className="checkbox-text">
                Tôi đồng ý với các điều khoản và bảo mật.
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            className="submit-button"
          >
            ĐĂNG KÝ
          </Button>
        </Form>

        {/* Login Link */}
        <div className="login-section">
          <p className="login-text">
            Đã có tài khoản?{" "}
            <span className="login-link" onClick={() => navigate("/login")}>
              Đăng nhập
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

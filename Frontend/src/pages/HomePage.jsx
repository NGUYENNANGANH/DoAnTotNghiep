import React, { useState, useEffect } from "react";
import { Button, message, Spin } from "antd";
import {
  RadarChartOutlined,
  WarningOutlined,
  ThunderboltOutlined,
  SafetyOutlined,
  PlusOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import dashboardApi from "../api/dashboardApi";
import "./HomePage.css";

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);
  const [targets, setTargets] = useState([]);
  const [scanSessions, setScanSessions] = useState([]);
  const [vulnerabilities, setVulnerabilities] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch tất cả dữ liệu song song
      const [profileRes, targetsRes, scansRes, vulnRes] = await Promise.all([
        dashboardApi.getProfile(),
        dashboardApi.getTargets(),
        dashboardApi.getScanSessions().catch(() => ({ data: [] })),
        dashboardApi.getVulnerabilities().catch(() => ({ data: [] })),
      ]);

      setUserProfile(profileRes.data);
      setTargets(targetsRes.data || []);
      setScanSessions(scansRes.data || []);
      setVulnerabilities(vulnRes.data || []);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      message.error("Không thể tải dữ liệu dashboard");
    } finally {
      setLoading(false);
    }
  };

  const userName = userProfile?.fullName || "Người dùng";
  const userPlan = "Professional Plan";

  // Tính toán số liệu thống kê từ dữ liệu thực
  const criticalVulnerabilities = vulnerabilities.filter(
    (v) => v.severity?.toLowerCase() === "critical",
  ).length;

  const runningScans = scanSessions.filter(
    (s) =>
      s.status?.toLowerCase() === "running" ||
      s.status?.toLowerCase() === "in progress",
  ).length;

  // Stats data
  const stats = [
    {
      icon: <RadarChartOutlined />,
      label: "Mục tiêu của tôi",
      value: targets?.length || "0",
      subtext: "Active",
      color: "blue",
    },
    {
      icon: <WarningOutlined />,
      label: "Lỗ hổng cần sửa",
      value: criticalVulnerabilities.toString(),
      subtext: "Critical",
      color: "red",
    },
    {
      icon: <ThunderboltOutlined />,
      label: "Đang thực hiện",
      value: runningScans.toString(),
      subtext: "Scans",
      color: "orange",
    },
    {
      icon: <SafetyOutlined />,
      label: "Điểm an toàn",
      value: `${calculateSecurityScore(vulnerabilities)}/100`,
      subtext: "+5 điểm",
      color: "green",
    },
  ];

  // Function to calculate security score
  function calculateSecurityScore(vulns) {
    if (vulns.length === 0) return "100";

    const severityWeights = {
      critical: 10,
      high: 5,
      medium: 2,
      low: 1,
    };

    let totalPenalty = 0;
    vulns.forEach((v) => {
      const severity = v.severity?.toLowerCase() || "low";
      totalPenalty += severityWeights[severity] || 1;
    });

    const score = Math.max(0, 100 - totalPenalty);
    return score.toString();
  }

  // Map scan sessions to recent scans format
  const recentScans =
    scanSessions?.map((scan) => {
      // Tìm target tương ứng
      const target = targets.find((t) => t.id === scan.targetId);
      const targetName = target?.url || `Target ${scan.targetId}`;
      const initials = targetName.substring(0, 2).toUpperCase();

      // Lọc vulnerabilities cho scan session này
      const scanVulns = vulnerabilities.filter(
        (v) => v.scanSessionId === scan.id,
      );
      const critical = scanVulns.filter(
        (v) => v.severity?.toLowerCase() === "critical",
      ).length;
      const high = scanVulns.filter(
        (v) => v.severity?.toLowerCase() === "high",
      ).length;

      // Format status
      let statusText = "Hoàn thành";
      let statusType = "success";
      if (
        scan.status?.toLowerCase() === "running" ||
        scan.status?.toLowerCase() === "in progress"
      ) {
        statusText = "Đang chạy";
        statusType = "processing";
      } else if (scan.status?.toLowerCase() === "failed") {
        statusText = "Thất bại";
        statusType = "error";
      }

      return {
        id: initials,
        target: targetName,
        status: statusText,
        statusType: statusType,
        date: scan.startTime
          ? new Date(scan.startTime).toLocaleDateString("vi-VN", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })
          : "N/A",
        critical: critical > 0 ? critical.toString() : "-",
        high: high > 0 ? high.toString() : "-",
        action: "Xem báo cáo",
      };
    }) || [];

  // Critical vulnerabilities for insights section
  const criticalVulnerabilitiesData = vulnerabilities
    .filter((v) => v.severity?.toLowerCase() === "critical")
    .slice(0, 5) // Lấy 5 lỗ hổng nghiêm trọng đầu tiên
    .map((vuln) => {
      const scan = scanSessions.find((s) => s.id === vuln.scanSessionId);
      const target = targets.find((t) => t.id === scan?.targetId);

      return {
        type: vuln.name || "Unknown Vulnerability",
        severity: "Critical",
        target: vuln.urlAffected || target?.url || "Unknown",
        payload: vuln.payloadUsed || "N/A",
        description: vuln.description || "No description",
        recommendation: vuln.recommendation || "No recommendation",
      };
    });

  // Hardcoded vulnerabilities nếu không có dữ liệu
  const displayVulnerabilities =
    criticalVulnerabilitiesData.length > 0
      ? criticalVulnerabilitiesData
      : [
          {
            name: "SQL Injection",
            target: "api.finance-app.com",
            severity: "critical",
          },
          {
            name: "XSS Reflected",
            target: "portal.user-login.net",
            severity: "high",
          },
        ];

  if (loading) {
    return (
      <div
        className="homepage-container"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="homepage-container">
      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-content">
          <div className="welcome-label">DASHBOARD TỔNG QUAN</div>
          <h1 className="welcome-title">Xin chào, {userName}!</h1>
          <div className="user-plan">
            <span className="plan-dot"></span>
            Gói dịch vụ: <strong>{userPlan}</strong>
          </div>
        </div>
        <Button className="scan-button" size="large">
          <PlusOutlined /> QUÉT MỚI NGAY
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className={`stat-card stat-${stat.color}`}>
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-subtext">{stat.subtext}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Actionable Insights */}
      <div className="insights-section">
        <div className="section-header">
          <WarningOutlined className="section-icon" />
          <h2 className="section-title">
            Việc cần làm ngay (Actionable Insights)
          </h2>
        </div>

        <div className="insights-content">
          <div className="insight-card">
            <div className="insight-badges">
              <span className="badge badge-warning">Cảnh báo</span>
              <span className="badge badge-time">Cấp nhật 2 giờ trước</span>
            </div>
            <h3 className="insight-title">
              Website 'shop-demo.com' chưa được quét
            </h3>
            <p className="insight-description">
              Website này chưa được kiểm tra trong 30 ngày qua. Hệ thống có thể
              bỏ lỡ các lỗ hổng mới.
            </p>
            <Button className="insight-action-btn">Quét lại ngay</Button>
          </div>

          <div className="vulnerabilities-card">
            <div className="vulnerabilities-header">
              <h3>Lỗ hổng nghiêm trọng</h3>
              <a href="#" className="view-all-link">
                Xem tất cả →
              </a>
            </div>
            <div className="vulnerabilities-list">
              {displayVulnerabilities.map((vuln, index) => (
                <div key={index} className="vulnerability-item">
                  <div
                    className={`vuln-indicator vuln-${vuln.severity?.toLowerCase() || "critical"}`}
                  ></div>
                  <div className="vuln-info">
                    <div className="vuln-name">{vuln.type || vuln.name}</div>
                    <div className="vuln-target">{vuln.target}</div>
                  </div>
                  <div className="vuln-arrow">›</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Scans Table */}
      <div className="scans-section">
        <div className="section-header">
          <RadarChartOutlined className="section-icon" />
          <h2 className="section-title">Lịch sử quét gần đây</h2>
        </div>

        <div className="scans-table-wrapper">
          <div className="table-search">
            <SearchOutlined className="search-icon" />
            <input
              type="text"
              placeholder="Tìm kiếm..."
              className="search-input"
            />
          </div>

          <table className="scans-table">
            <thead>
              <tr>
                <th>MỤC TIÊU (TARGET)</th>
                <th>TRẠNG THÁI</th>
                <th>NGÀY QUÉT</th>
                <th>CRITICAL</th>
                <th>HIGH</th>
                <th>HÀNH ĐỘNG</th>
              </tr>
            </thead>
            <tbody>
              {recentScans.map((scan, index) => (
                <tr key={index}>
                  <td>
                    <div className="target-cell">
                      <span className="target-id">{scan.id}</span>
                      <span className="target-name">{scan.target}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge status-${scan.statusType}`}>
                      ● {scan.status}
                    </span>
                  </td>
                  <td className="date-cell">{scan.date}</td>
                  <td className="severity-cell">
                    {scan.critical !== "-" ? (
                      <span className="severity-critical">{scan.critical}</span>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td className="severity-cell">
                    {scan.high !== "-" && scan.high !== "..." ? (
                      <span className="severity-high">{scan.high}</span>
                    ) : (
                      scan.high
                    )}
                  </td>
                  <td>
                    <a href="#" className="action-link">
                      {scan.action}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="table-footer">
            <a href="#" className="view-all-link">
              Xem toàn bộ lịch sử →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

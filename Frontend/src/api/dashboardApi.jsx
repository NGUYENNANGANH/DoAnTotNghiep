import axiosClient from "./axiosClient";

const dashboardApi = {
  // Lấy thông tin profile người dùng
  getProfile: () => {
    return axiosClient.post("/api/Auth/Profile");
  },

  // Lấy danh sách targets
  getTargets: () => {
    return axiosClient.get("/api/Target");
  },

  // Thêm target mới
  addTarget: (data) => {
    return axiosClient.post("/api/Target", data);
  },

  // Xóa target
  deleteTarget: (id) => {
    return axiosClient.delete(`/api/Target/${id}`);
  },

  // Lấy danh sách scan sessions
  getScanSessions: () => {
    return axiosClient.get("/api/ScanSession");
  },

  // Lấy danh sách vulnerabilities
  getVulnerabilities: () => {
    return axiosClient.get("/api/Vulnerability");
  },

  // Logout
  logout: () => {
    return axiosClient.post("/api/Auth/Logout");
  },
};

export default dashboardApi;

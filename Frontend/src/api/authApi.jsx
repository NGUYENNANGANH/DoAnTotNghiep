import axiosClient from "./axiosClient";

const authApi = {
  login: (data) => {
    return axiosClient.post("/api/Auth/login", data);
  },
  register: (data) => {
    return axiosClient.post("/api/Auth/register", data);
  },
};
export default authApi;

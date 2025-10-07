import axios from "axios";

export const loginController = async (data) => {
  try {
    const res = await axios.post("http://localhost:5000/api/auth/login", data);
    return res.data;
  } catch (err) {
    throw err.response?.data?.message || "Login failed";
  }
};

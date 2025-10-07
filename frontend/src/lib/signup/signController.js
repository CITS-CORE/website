import axios from "axios";

export const signController = async (data) => {
  try {
    const res = await axios.post("http://localhost:5000/api/auth/signup", data);
    return res.data;
  } catch (err) {
    throw err.response?.data?.message || "Signup failed";
  }
};

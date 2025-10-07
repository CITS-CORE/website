import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signController } from "./signController";
import { SignModel } from "./signModel";

export default function SignView() {
  const [form, setForm] = useState(SignModel);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev =>
      type === "checkbox"
        ? { ...prev, [name]: checked }
        : { ...prev, [name]: value }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (!form.termsAgreed) {
      setError("Please agree to the Terms & Conditions");
      return;
    }
    try {
      await signController(form);
      navigate("/onboarding");
    } catch (err) {
      setError(err);
    }
  };

  return (
    <div className="flex min-h-screen">
      <div className="flex-1 flex flex-col justify-center items-center bg-white px-20">
        <button onClick={() => navigate(-1)} className="self-start mb-3 text-xl">&larr;</button>
        <h2 className="text-3xl font-bold mb-1">Create Account</h2>
        <p className="mb-8 text-gray-500">Start your learning journey today</p>
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-5">
          <input name="name" placeholder="Full Name" required className="w-full py-3 px-4 rounded-xl border bg-gray-100" value={form.name} onChange={handleChange} />
          <input name="email" type="email" placeholder="Email Address" required className="w-full py-3 px-4 rounded-xl border bg-gray-100" value={form.email} onChange={handleChange} />
          <input name="phone" type="tel" placeholder="Phone Number" required className="w-full py-3 px-4 rounded-xl border bg-gray-100" value={form.phone} onChange={handleChange} />
          <input name="dob" type="date" required className="w-full py-3 px-4 rounded-xl border bg-gray-100" value={form.dob} onChange={handleChange} />
          <select name="gender" required className="w-full py-3 px-4 rounded-xl border bg-gray-100" value={form.gender} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <div className="relative">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              required
              placeholder="Password"
              className="w-full py-3 px-4 pr-10 rounded-xl border bg-gray-100"
              value={form.password}
              onChange={handleChange}
            />
            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}>
              <svg width="22" height="22" fill="none"><ellipse cx="11" cy="11" rx="8" ry="7" stroke="#888"/><circle cx="11" cy="11" r="3" stroke="#888"/></svg>
            </span>
          </div>
          <div className="relative">
            <input
              name="confirmPassword"
              type={showConfirm ? "text" : "password"}
              required
              placeholder="Confirm Password"
              className="w-full py-3 px-4 pr-10 rounded-xl border bg-gray-100"
              value={form.confirmPassword}
              onChange={handleChange}
            />
            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                  onClick={() => setShowConfirm(!showConfirm)}>
              <svg width="22" height="22" fill="none"><ellipse cx="11" cy="11" rx="8" ry="7" stroke="#888"/><circle cx="11" cy="11" r="3" stroke="#888"/></svg>
            </span>
          </div>
          <label className="flex items-center gap-2 text-gray-600 text-sm">
            <input type="checkbox" name="termsAgreed" checked={form.termsAgreed} onChange={handleChange} required />
            I agree to the <a href="/terms" className="text-blue-500 hover:underline">Terms & Conditions</a>
          </label>
          <button type="submit" className="w-full py-3 rounded-xl text-white font-bold bg-gradient-to-r from-blue-500 via-blue-400 to-blue-600 shadow">
            Create Account
          </button>
        </form>
        {error && <p className="text-red-500 mt-3">{error}</p>}
      </div>
      <div className="flex-1 bg-gray-900"></div>
    </div>
  );
}

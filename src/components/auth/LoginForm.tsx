import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z, ZodError } from "zod";
import { logIn, clearUserCache } from "../../api/auth";
import { useAuth } from "../../contexts/AuthContext";
import { showErrorToast, showSuccessToast } from "../../utils/errorHandler";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" }),
});

const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const [form, setForm] = useState<{ email: string; password: string }>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = loginSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: { email?: string; password?: string } = {};
      (result.error as ZodError).issues.forEach((err) => {
        if (err.path[0] === "email") fieldErrors.email = err.message;
        if (err.path[0] === "password") fieldErrors.password = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setLoading(true);
    try {
      // First try as company, then as user
      let user;
      try {
        const companyResult = await logIn({ ...form, userType: 'company' });
        user = companyResult.user;
        
        // Clear any cached user data to ensure fresh data is fetched
        clearUserCache();
        
      } catch (companyError) {
        const userResult = await logIn({ ...form, userType: 'user' });
        user = userResult.user;
      }
      
      // Clear user cache to ensure fresh data on next fetch
      clearUserCache();
      
      // Use the refreshUser method to fetch fresh data from /api/auth/me
      await refreshUser();
      
      showSuccessToast(
        `Logged in successfully${user.name || user.lastName ? `, ${user.name || user.lastName}` : ""}!`
      );
      
      if (user.role === "admin") {
        navigate("/admin/dashboard");
      } else if (user.role === "agent") {
        navigate("/agent/dashboard");
      } else if (user.role === "company") {
        navigate("/company/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    } catch (err) {
      showErrorToast(err as any);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md mx-auto bg-[#181c2f] rounded-2xl p-8 shadow-xl flex flex-col gap-4"
    >
      <h4 className="text-2xl font-bold text-white mb-2">Welcome to skaff money host</h4>
      <p className="text-slate-300 mb-4">Sign in to your account</p>
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-slate-400 text-sm">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          className={`px-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 transition text-base bg-[#181c2f] text-white ${
            errors.email ? "border-red-500" : "border-slate-700"
          }`}
          value={form.email}
          onChange={handleChange}
          autoComplete="email"
        />
        {errors.email && (
          <span className="text-red-500 text-xs mt-1">{errors.email}</span>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="text-slate-400 text-sm">
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className={`px-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-blue-500 transition text-base bg-[#181c2f] text-white w-full ${
              errors.password ? "border-red-500" : "border-slate-700"
            }`}
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
          />
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-400 focus:outline-none"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-5.523 0-10-4.477-10-10 0-1.657.336-3.234.938-4.675M15 12a3 3 0 11-6 0 3 3 0 016 0zm6.062-4.675A9.956 9.956 0 0122 9c0 5.523-4.477 10-10 10-.69 0-1.364-.07-2.025-.2M9.88 9.88l4.24 4.24"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0zm7-2s-3-5-10-5S2 10 2 10s3 5 10 5 10-5 10-5z"
                />
              </svg>
            )}
          </button>
        </div>
        {errors.password && (
          <span className="text-red-500 text-xs mt-1">{errors.password}</span>
        )}
      </div>
      <div className="flex justify-end mb-2">
        <Link
          to="/auth/forgot-password"
          className="text-blue-400 text-sm hover:underline"
        >
          Forgot password?
        </Link>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base transition disabled:opacity-60 disabled:cursor-not-allowed mb-2"
      >
        {loading ? "Logging in..." : "Log in"}
      </button>
      <div className="text-center text-slate-400 text-sm">
        Don't have an account?{" "}
        <Link to="/auth/signup" className="text-blue-400 hover:underline">
          Sign up
        </Link>
      </div>
    </form>
  );
};
export default LoginForm;

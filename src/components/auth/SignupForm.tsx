import React, { useState } from "react";
import { signUp } from "@/api/auth";
import { useNavigate, Link } from "react-router-dom";
import { showErrorToast, showSuccessToast } from "../../utils/errorHandler";
import {
  Eye,
  EyeOff,
  User,
  Mail,
  Phone,
  Lock,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { z } from "zod";

// Zod validation schema
const signupSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be less than 50 characters")
    .regex(/^[a-zA-Z\s]+$/, "First name can only contain letters and spaces"),

  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be less than 50 characters")
    .regex(/^[a-zA-Z\s]+$/, "Last name can only contain letters and spaces"),

  email: z
    .string()
    .email("Please enter a valid email address")
    .min(5, "Email must be at least 5 characters")
    .max(100, "Email must be less than 100 characters"),

  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number must be less than 15 digits")
    .regex(/^\+?[\d\s-]+$/, "Please enter a valid phone number"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(50, "Password must be less than 50 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(
      /[^A-Za-z0-9]/,
      "Password must contain at least one special character"
    ),
});

type SignupFormData = z.infer<typeof signupSchema>;
type FormErrors = Partial<Record<keyof SignupFormData, string>>;

const SignupForm: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<SignupFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof SignupFormData, boolean>>
  >({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name as keyof SignupFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    validateField(
      name as keyof SignupFormData,
      form[name as keyof SignupFormData]
    );
  };

  const validateField = (field: keyof SignupFormData, value: string) => {
    try {
      signupSchema.pick({ [field]: true }).parse({ [field]: value });
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    } catch (error) {
      if (error instanceof z.ZodError) {
        const firstError =
          error.errors && error.errors[0]
            ? error.errors[0].message
            : "Invalid input.";
        setErrors((prev) => ({ ...prev, [field]: firstError }));
      }
    }
  };

  const validateForm = (): boolean => {
    try {
      signupSchema.parse(form);
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: FormErrors = {};
        error.errors.forEach((err) => {
          const path = err.path[0] as keyof SignupFormData;
          newErrors[path] = err.message;
        });
        setErrors(newErrors);

        // Mark all fields as touched to show errors
        setTouched({
          firstName: true,
          lastName: true,
          email: true,
          phone: true,
          password: true,
        });
      }
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      showErrorToast("Please fix the validation errors before submitting.");
      return;
    }

    setLoading(true);
    try {
      await signUp(form);
      showSuccessToast(
        "Account created successfully! Please log in to continue."
      );
      navigate("/auth/login");
    } catch (err: any) {
      showErrorToast(err);
    } finally {
      setLoading(false);
    }
  };

  const getInputClassName = (
    fieldName: keyof SignupFormData,
    hasError: boolean
  ) =>
    `w-full pl-10 pr-4 py-3 bg-slate-800/50 backdrop-blur-sm border rounded-lg text-white placeholder-slate-400 outline-none transition-all duration-200 focus:ring-2 group-hover:border-slate-600 ${
      hasError
        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
        : "border-slate-700 focus:border-blue-500 focus:ring-blue-500/20"
    }`;

  const isFormValid = Object.keys(errors).length === 0;

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent mb-2">
          Create Your Account
        </h2>
        <p className="text-slate-400 text-sm sm:text-base">
          Join Skaff Money Host and start your investment journey
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User
                size={18}
                className={
                  errors.firstName
                    ? "text-red-500"
                    : "text-slate-500 group-focus-within:text-blue-500 transition-colors"
                }
              />
            </div>
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={form.firstName}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              className={getInputClassName("firstName", !!errors.firstName)}
            />
            {errors.firstName && touched.firstName && (
              <div className="absolute right-3 top-3 text-red-500">
                <AlertCircle size={16} />
              </div>
            )}
            {errors.firstName && touched.firstName && (
              <p className="text-red-400 text-xs mt-1 flex items-center space-x-1">
                <AlertCircle size={12} />
                <span>{errors.firstName}</span>
              </p>
            )}
          </div>

          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User
                size={18}
                className={
                  errors.lastName
                    ? "text-red-500"
                    : "text-slate-500 group-focus-within:text-blue-500 transition-colors"
                }
              />
            </div>
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={form.lastName}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              className={getInputClassName("lastName", !!errors.lastName)}
            />
            {errors.lastName && touched.lastName && (
              <div className="absolute right-3 top-3 text-red-500">
                <AlertCircle size={16} />
              </div>
            )}
            {errors.lastName && touched.lastName && (
              <p className="text-red-400 text-xs mt-1 flex items-center space-x-1">
                <AlertCircle size={12} />
                <span>{errors.lastName}</span>
              </p>
            )}
          </div>
        </div>

        {/* Email */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Mail
              size={18}
              className={
                errors.email
                  ? "text-red-500"
                  : "text-slate-500 group-focus-within:text-blue-500 transition-colors"
              }
            />
          </div>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            className={getInputClassName("email", !!errors.email)}
          />
          {errors.email && touched.email && (
            <div className="absolute right-3 top-3 text-red-500">
              <AlertCircle size={16} />
            </div>
          )}
          {errors.email && touched.email && (
            <p className="text-red-400 text-xs mt-1 flex items-center space-x-1">
              <AlertCircle size={12} />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Phone
              size={18}
              className={
                errors.phone
                  ? "text-red-500"
                  : "text-slate-500 group-focus-within:text-blue-500 transition-colors"
              }
            />
          </div>
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            className={getInputClassName("phone", !!errors.phone)}
          />
          {errors.phone && touched.phone && (
            <div className="absolute right-3 top-3 text-red-500">
              <AlertCircle size={16} />
            </div>
          )}
          {errors.phone && touched.phone && (
            <p className="text-red-400 text-xs mt-1 flex items-center space-x-1">
              <AlertCircle size={12} />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        {/* Password */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Lock
              size={18}
              className={
                errors.password
                  ? "text-red-500"
                  : "text-slate-500 group-focus-within:text-blue-500 transition-colors"
              }
            />
          </div>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            className={getInputClassName("password", !!errors.password)}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-300 transition-colors"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
          {errors.password && touched.password && (
            <div className="absolute right-10 top-3 text-red-500">
              <AlertCircle size={16} />
            </div>
          )}
          {errors.password && touched.password && (
            <p className="text-red-400 text-xs mt-1 flex items-center space-x-1">
              <AlertCircle size={12} />
              <span>{errors.password}</span>
            </p>
          )}
        </div>

        {/* Password Requirements */}
        <div className="p-3 bg-slate-800/30 rounded-lg border border-slate-700/50">
          <p className="text-xs text-slate-400 mb-2">Password must contain:</p>
          <div className="grid grid-cols-2 gap-1 text-xs">
            <span
              className={`flex items-center space-x-1 ${
                form.password.length >= 8 ? "text-green-400" : "text-slate-500"
              }`}
            >
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  form.password.length >= 8 ? "bg-green-400" : "bg-slate-600"
                }`}
              />
              <span>8+ characters</span>
            </span>
            <span
              className={`flex items-center space-x-1 ${
                /[A-Z]/.test(form.password)
                  ? "text-green-400"
                  : "text-slate-500"
              }`}
            >
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  /[A-Z]/.test(form.password) ? "bg-green-400" : "bg-slate-600"
                }`}
              />
              <span>Uppercase letter</span>
            </span>
            <span
              className={`flex items-center space-x-1 ${
                /[a-z]/.test(form.password)
                  ? "text-green-400"
                  : "text-slate-500"
              }`}
            >
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  /[a-z]/.test(form.password) ? "bg-green-400" : "bg-slate-600"
                }`}
              />
              <span>Lowercase letter</span>
            </span>
            <span
              className={`flex items-center space-x-1 ${
                /[0-9]/.test(form.password)
                  ? "text-green-400"
                  : "text-slate-500"
              }`}
            >
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  /[0-9]/.test(form.password) ? "bg-green-400" : "bg-slate-600"
                }`}
              />
              <span>Number</span>
            </span>
            <span
              className={`flex items-center space-x-1 ${
                /[^A-Za-z0-9]/.test(form.password)
                  ? "text-green-400"
                  : "text-slate-500"
              }`}
            >
              <div
                className={`w-1.5 h-1.5 rounded-full ${
                  /[^A-Za-z0-9]/.test(form.password)
                    ? "bg-green-400"
                    : "bg-slate-600"
                }`}
              />
              <span>Special character</span>
            </span>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !isFormValid}
          className="w-full group relative bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:hover:from-blue-600 disabled:hover:to-blue-700"
        >
          <div className="flex items-center justify-center space-x-2">
            <span>{loading ? "Creating Account..." : "Create Account"}</span>
            {!loading && (
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            )}
          </div>
        </button>

        {/* Login Link */}
        <div className="text-center pt-4 border-t border-slate-700/50">
          <p className="text-slate-400 text-sm">
            Already have an account?{" "}
            <Link
              to="/auth/login"
              className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-200 hover:underline"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </form>

      {/* Terms Notice */}
      <div className="mt-6 p-4 bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-700/50">
        <p className="text-xs text-slate-400 text-center">
          By creating an account, you agree to our{" "}
          <a href="#" className="text-blue-400 hover:text-blue-300 underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-blue-400 hover:text-blue-300 underline">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
};

export default SignupForm;

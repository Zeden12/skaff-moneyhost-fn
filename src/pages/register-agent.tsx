import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api/auth";
import { fetchAgentInviteDetails } from "../api/agent";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, CheckCircle, AlertCircle } from "lucide-react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

const RegisterAgent: React.FC = () => {
  const [searchParams] = useSearchParams();
  const agentId = searchParams.get("agentId");
  const token = searchParams.get("token");
  const [loading, setLoading] = useState(false);
  const [inviteLoading, setInviteLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  type Agent = {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: string;
    isVerified: boolean;
    isEmailVerified: boolean;
    isBanned: boolean;
    _id: string;
    createdAt: string;
    updatedAt: string;
    profileShareId?: string;
    wallet?: string;
  };

  const [agent, setAgent] = useState<Agent | null>(null);
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isAutoFilled, setIsAutoFilled] = useState(false);

  useEffect(() => {
    const fetchInviteDetails = async () => {
      if (!agentId || !token) return;

      setInviteLoading(true);
      try {
        const inviteDetails = await fetchAgentInviteDetails(agentId, token);
        setEmail(inviteDetails.email);
        setPhone(inviteDetails.phone);
        setIsAutoFilled(true);
      } catch (err) {
        console.error("Failed to fetch invite details:", err);
      } finally {
        setInviteLoading(false);
      }
    };

    fetchInviteDetails();
  }, [agentId, token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post(
        `/api/auth/register-agent`,
        {
          firstName,
          lastName,
          email,
          phone,
          password,
        },
        {
          params: { agentId, token },
        }
      );
      if (res.data.success) {
        setAgent(res.data.data);
        setSuccess(true);
        setTimeout(() => {
          navigate("/auth/login");
        }, 2000);
      } else {
        setError(res.data.message || "Registration failed.");
      }
    } catch (err: unknown) {
      console.error("Agent registration error:", err);
      let message = "Registration failed.";
      if (typeof err === "object" && err && "response" in err) {
        if (err.response?.data?.message) message = err.response.data.message;
      } else if (err instanceof Error) {
        message = err.message;
      }
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <style>{`
        /* Perfect custom styles for react-phone-number-input */
        .PhoneInput {
          display: flex;
          align-items: stretch;
          width: 100%;
          gap: 0.5rem;
        }
        
        .PhoneInputInput {
          flex: 1;
          width: 100%;
          padding: 0.75rem 1rem;
          background-color: rgba(15, 23, 42, 0.5);
          border: 1px solid rgb(71, 85, 105);
          border-radius: 0.5rem;
          color: white;
          font-size: 1rem;
          outline: none;
          transition: all 0.2s ease;
        }
        
        .PhoneInputInput:focus {
          border-color: transparent;
          box-shadow: 0 0 0 2px rgb(59, 130, 246);
        }
        
        .PhoneInputInput::placeholder {
          color: rgb(100, 116, 139);
        }
        
        .PhoneInputInput:disabled {
          background-color: rgba(15, 23, 42, 0.3);
          border-color: rgb(51, 65, 85);
          color: rgb(100, 116, 139);
          cursor: not-allowed;
        }
        
        .PhoneInputCountry {
          position: relative;
          display: flex;
          align-items: center;
          padding: 0 0.75rem;
          background-color: rgba(15, 23, 42, 0.5);
          border: 1px solid rgb(71, 85, 105);
          border-radius: 0.5rem;
          transition: all 0.2s ease;
          min-width: 80px;
        }
        
        .PhoneInputCountry:hover:not(:has(.PhoneInputCountrySelect:disabled)) {
          border-color: rgb(100, 116, 139);
          background-color: rgba(15, 23, 42, 0.7);
        }
        
        .PhoneInputCountry:has(.PhoneInputCountrySelect:focus) {
          border-color: rgb(59, 130, 246);
          box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
        }
        
        .PhoneInputCountryIcon {
          width: 1.5rem;
          height: 1.125rem;
          margin-right: 0.5rem;
          border-radius: 0.125rem;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
          flex-shrink: 0;
        }
        
        .PhoneInputCountryIcon img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .PhoneInputCountrySelect {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 100%;
          z-index: 1;
          border: 0;
          opacity: 0;
          cursor: pointer;
        }
        
        .PhoneInputCountrySelect:disabled {
          cursor: not-allowed;
        }
        
        .PhoneInputCountrySelectArrow {
          display: block;
          content: '';
          width: 0;
          height: 0;
          margin-left: 0.25rem;
          border-left: 0.3rem solid transparent;
          border-right: 0.3rem solid transparent;
          border-top: 0.4rem solid rgb(148, 163, 184);
          opacity: 0.8;
          transition: opacity 0.2s;
          flex-shrink: 0;
        }
        
        .PhoneInputCountry:hover:not(:has(.PhoneInputCountrySelect:disabled)) .PhoneInputCountrySelectArrow {
          opacity: 1;
          border-top-color: rgb(203, 213, 225);
        }
        
        .PhoneInputCountry:has(.PhoneInputCountrySelect:disabled) {
          opacity: 0.5;
          cursor: not-allowed;
          background-color: rgba(15, 23, 42, 0.3);
          border-color: rgb(51, 65, 85);
        }
        
        /* Responsive adjustments */
        @media (max-width: 640px) {
          .PhoneInputCountry {
            min-width: 70px;
            padding: 0 0.5rem;
          }
          
          .PhoneInputCountryIcon {
            width: 1.25rem;
            height: 0.9375rem;
          }
        }
      `}</style>

      <div className="w-full max-w-md">
      
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Agent Registration
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Complete your registration to activate your account
          </p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-700/50 p-6 sm:p-8">
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {success ? (
            <div className="space-y-6">
              <div className="p-4 bg-green-500/10 border border-green-500/50 rounded-lg flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-green-400 font-semibold mb-1">
                    Agent registered successfully!
                  </p>
                  <p className="text-green-400/70 text-sm">
                    Redirecting to login...
                  </p>
                </div>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-5 space-y-3">
                <h3 className="text-white font-semibold text-lg mb-4">
                  Registration Details
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                    <span className="text-slate-400">Name</span>
                    <span className="text-white font-medium">
                      {agent?.firstName} {agent?.lastName}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                    <span className="text-slate-400">Email</span>
                    <span className="text-white font-medium break-all text-right ml-4">
                      {agent?.email}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                    <span className="text-slate-400">Phone</span>
                    <span className="text-white font-medium">
                      {agent?.phone}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                    <span className="text-slate-400">Role</span>
                    <span className="text-white font-medium capitalize">
                      {agent?.role}
                    </span>
                  </div>
                  {agent?.profileShareId && (
                    <div className="flex justify-between items-center py-2">
                      <span className="text-slate-400">Profile ID</span>
                      <span className="text-white font-medium font-mono text-xs">
                        {agent.profileShareId}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <>
              {inviteLoading && (
                <div className="mb-6 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <p className="text-blue-400 text-sm flex items-center gap-2">
                    <span className="inline-block w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></span>
                    Loading invite details...
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      placeholder="First Name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      placeholder="Last Name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={isAutoFilled}
                    className={`w-full px-4 py-3 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                      isAutoFilled
                        ? "bg-slate-900/30 border border-slate-700 text-slate-400 cursor-not-allowed"
                        : "bg-slate-900/50 border border-slate-600"
                    }`}
                  />
                  {isAutoFilled && (
                    <p className="mt-1 text-xs text-slate-500">
                      Pre-filled from invite
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Phone Number
                  </label>
                  <PhoneInput
                    international
                    countryCallingCodeEditable={false}
                    defaultCountry="RW"
                    value={phone}
                    onChange={(value) => setPhone(value || "")}
                    disabled={isAutoFilled}
                    placeholder="Enter phone number"
                  />
                  {isAutoFilled && (
                    <p className="mt-1 text-xs text-slate-500">
                      Pre-filled from invite
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full px-4 py-3 pr-12 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300 transition-colors p-1"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all transform ${
                    loading
                      ? "bg-slate-600 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700 active:scale-95 shadow-lg shadow-blue-500/30"
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Registering...
                    </span>
                  ) : (
                    "Complete Registration"
                  )}
                </button>
              </form>
            </>
          )}
        </div>

        <p className="text-center text-slate-500 text-sm mt-6">
          Already have an account?{" "}
          <a
            href="/auth/login"
            className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
          >
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
};

export default RegisterAgent;
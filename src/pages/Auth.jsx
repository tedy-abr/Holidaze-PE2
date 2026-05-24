import { useState, useEffect } from "react";
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  Info,
  Link as LinkIcon,
} from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { authApi } from "../api/api";

export default function Auth() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isLogin, setIsLogin] = useState(true);

  useEffect(() => {
    const formType = searchParams.get("form");
    setIsLogin(formType !== "signup");
  }, [searchParams]);

  // Form Fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState("");
  const [isVenueManager, setIsVenueManager] = useState(false);

  // Status States
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setIsLoading(true);

    try {
      if (isLogin) {
        await authApi.login(email, password);
        window.dispatchEvent(new Event("authChange"));
        navigate(-1);
      } else {
        // Alphanumeric & Underscore Username Check
        const nameRegex = /^[a-zA-Z0-9_]+$/;
        if (!nameRegex.test(name)) {
          throw new Error(
            "Full name/username can only contain letters, numbers, and underscores (no spaces or punctuation).",
          );
        }

        // Student Email Check
        if (!email.endsWith("@stud.noroff.no")) {
          throw new Error("Email must end with @stud.noroff.no");
        }

        // Password Length Check
        if (password.length < 8) {
          throw new Error("Password must be at least 8 characters long.");
        }

        await authApi.register(name, email, password, avatar, isVenueManager);
        // Automatically log in after registration
        await authApi.login(email, password);
        window.dispatchEvent(new Event("authChange"));
        navigate("/");
      }
    } catch (err) {
      setErrorMsg(err.message || "An error occurred during authentication.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-slate-50">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-bold font-sans tracking-tight text-slate-900">
          {isLogin ? "Welcome back" : "Create an account"}
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setErrorMsg("");
            }}
            className="font-medium text-brand hover:text-brand-hover transition-colors focus:outline-none"
          >
            {isLogin ? "Sign up" : "Log in"}
          </button>
        </p>
      </div>

      <div className="mt-8 mx-4 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 rounded-2xl sm:px-10 border border-slate-100">
          {errorMsg && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 flex items-start text-red-600 text-sm">
              <Info className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Account Type Toggle Register only */}
            {!isLogin && (
              <div className="mb-6">
                <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">
                  Account Type
                </label>
                <div className="bg-slate-50 border border-slate-200 p-1.5 rounded-xl flex gap-1">
                  <button
                    type="button"
                    onClick={() => setIsVenueManager(false)}
                    className={`flex-1 py-2.5 text-center text-sm font-semibold rounded-lg transition-all focus:outline-none cursor-pointer ${
                      !isVenueManager
                        ? "bg-brand text-white shadow-sm"
                        : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    Customer
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsVenueManager(true)}
                    className={`flex-1 py-2.5 text-center text-sm font-semibold rounded-lg transition-all focus:outline-none cursor-pointer ${
                      isVenueManager
                        ? "bg-brand text-white shadow-sm"
                        : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    Venue Manager
                  </button>
                </div>
              </div>
            )}

            {/* Name field Register only */}
            {!isLogin && (
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-slate-700"
                >
                  Full name
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 focus:ring-brand focus:border-brand border bg-slate-50/50 transition-colors"
                    placeholder="your_name"
                  />
                </div>
              </div>
            )}

            {/* Email field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700"
              >
                Email address
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 focus:ring-brand focus:border-brand border bg-slate-50/50 transition-colors"
                  placeholder="email@stud.noroff.no"
                />
              </div>
              {!isLogin && (
                <p className="mt-2 text-xs text-slate-500 flex items-center">
                  <Info className="w-3.5 h-3.5 mr-1 text-slate-400" />
                  Must be a valid student email ending in @stud.noroff.no
                </p>
              )}
            </div>

            {/* Password field */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 focus:ring-brand focus:border-brand border bg-slate-50/50 transition-colors"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Avatar field Register only */}
            {!isLogin && (
              <div>
                <label
                  htmlFor="avatar"
                  className="block text-sm font-medium text-slate-700"
                >
                  Avatar URL (Optional)
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <LinkIcon className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    id="avatar"
                    name="avatar"
                    type="url"
                    value={avatar}
                    onChange={(e) => setAvatar(e.target.value)}
                    className="block w-full pl-10 sm:text-sm border-slate-300 rounded-xl py-3 px-4 focus:ring-brand focus:border-brand border bg-slate-50/50 transition-colors"
                  />
                </div>
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-md shadow-brand/20 text-sm font-semibold text-white bg-brand hover:bg-brand-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="inline-block animate-spin mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                ) : null}
                {isLogin ? "Sign in" : "Create account"}
                {!isLoading && <ArrowRight className="ml-2 w-4 h-4" />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

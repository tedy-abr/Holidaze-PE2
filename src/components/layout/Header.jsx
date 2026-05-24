import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, LogOut, ChevronDown, User } from "lucide-react";
import { getStoredAuth, clearAuth } from "../../api/api";
import AvatarPlaceholder from "../common/AvatarPlaceholder";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [auth, setAuth] = useState(getStoredAuth());
  const navigate = useNavigate();

  useEffect(() => {
    const handleAuthChange = () => {
      setAuth(getStoredAuth());
    };
    window.addEventListener("authChange", handleAuthChange);
    return () => window.removeEventListener("authChange", handleAuthChange);
  }, []);

  const handleLogout = () => {
    clearAuth();
    setAuth({ token: null, profile: null, apiKey: null });
    window.dispatchEvent(new Event("authChange"));
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
    navigate("/");
  };

  const { profile } = auth;

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              to="/"
              className="text-2xl font-bold font-sans tracking-tight text-brand"
            >
              Holidaze
            </Link>
          </div>

          {/* Desktop Navigation */}

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {profile ? (
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center space-x-2 bg-slate-50 border border-slate-200 rounded-full px-4 py-2 hover:bg-slate-100 transition-colors focus:outline-none"
                >
                  {profile.avatar?.url ? (
                    <img
                      src={profile.avatar.url}
                      alt={profile.name}
                      className="w-7 h-7 rounded-full object-cover border border-slate-200"
                    />
                  ) : (
                    <AvatarPlaceholder className="w-7 h-7 rounded-full border border-slate-200" />
                  )}
                  <span className="text-slate-700 font-medium text-sm">
                    {profile.name}
                  </span>
                  <ChevronDown className="w-4 h-4 text-slate-500" />
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50">
                    <div className="px-4 py-2 border-b border-slate-100 mb-1">
                      <p className="text-xs text-slate-400">Signed in as</p>
                      <p className="text-sm font-semibold text-slate-800 truncate">
                        {profile.email}
                      </p>
                    </div>
                    <Link
                      to="/profile"
                      onClick={() => setIsDropdownOpen(false)}
                      className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 flex items-center transition-colors"
                    >
                      <User className="w-4 h-4 mr-2 text-slate-400" />
                      My Profile
                    </Link>
                    <button
                      onClick={() => {
                        setIsDropdownOpen(false);
                        handleLogout();
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center transition-colors border-t border-slate-50"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-3 ml-4">
                <Link
                  to="/auth?form=login"
                  className="text-slate-600 hover:text-brand font-medium transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/auth?form=signup"
                  className="bg-brand hover:bg-brand-hover text-white px-5 py-2 rounded-full font-medium transition-colors"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden space-x-4">
            <button
              className="p-2 text-slate-600 hover:text-brand"
              aria-label="Menu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
            {profile ? (
              <div className="space-y-3 px-3">
                <div className="flex items-center space-x-3 mb-4">
                  {profile.avatar?.url ? (
                    <img
                      src={profile.avatar.url}
                      alt={profile.name}
                      className="w-10 h-10 rounded-full object-cover border border-slate-200"
                    />
                  ) : (
                    <AvatarPlaceholder className="w-10 h-10 rounded-full border border-slate-200" />
                  )}
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      {profile.name}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {profile.email}
                    </p>
                  </div>
                </div>
                <Link
                  to="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full py-3 px-4 text-center font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors shadow-sm flex items-center justify-center border border-slate-200"
                >
                  <User className="w-4 h-4 mr-2 text-slate-500" />
                  My Profile
                </Link>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full mt-2 py-3 px-4 text-center font-semibold text-white bg-red-500 hover:bg-red-600 rounded-xl transition-colors shadow-sm flex items-center justify-center"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/auth?form=login"
                  className="block px-3 py-3 text-base font-medium text-slate-900 hover:bg-slate-50 hover:text-brand rounded-md transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Log in
                </Link>
                <Link
                  to="/auth?form=signup"
                  className="block mt-2 px-3 py-3 text-base font-medium text-center text-white bg-brand hover:bg-brand-hover rounded-xl transition-colors shadow-sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

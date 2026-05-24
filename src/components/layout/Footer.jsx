import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-500">
        <div className="flex items-center space-x-3">
          <Link
            to="/"
            className="text-xl font-bold font-sans tracking-tight text-brand hover:opacity-90 transition-opacity"
          >
            Holidaze
          </Link>
          <span className="text-slate-300 hidden sm:inline">|</span>
          <p className="text-xs sm:text-sm font-medium">
            &copy; {new Date().getFullYear()} Holidaze. All rights reserved.
          </p>
        </div>
        <div className="flex space-x-6">
          <Link
            to="/"
            className="hover:text-brand transition-colors text-xs sm:text-sm font-medium"
          >
            Privacy Policy
          </Link>
          <Link
            to="/"
            className="hover:text-brand transition-colors text-xs sm:text-sm font-medium"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}

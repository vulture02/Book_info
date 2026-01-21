import { useState } from "react";
import { Link, useLocation } from "react-router";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-wide hover:scale-105 transition-transform duration-200 flex items-center space-x-2"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
          <span>BookInfoApp</span>
        </Link>

        <div className="hidden md:flex space-x-2 justify-center flex-1">
          <Link
            to="/"
            className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-200 ${
              isActive("/")
                ? "bg-white text-blue-600 shadow-md"
                : "hover:bg-white/10"
            }`}
          >
            Home
          </Link>

          <Link
            to="/add-book"
            className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-200 ${
              isActive("/add-book")
                ? "bg-white text-blue-600 shadow-md"
                : "hover:bg-white/10"
            }`}
          >
            Add Book
          </Link>

          <Link
            to="/about"
            className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-200 ${
              isActive("/about")
                ? "bg-white text-blue-600 shadow-md"
                : "hover:bg-white/10"
            }`}
          >
            About
          </Link>
        </div>

        <div className="hidden md:block">
          <button className="bg-white text-blue-600 px-6 py-2.5 rounded-lg font-medium hover:bg-gray-100 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105">
            Login
          </button>
        </div>

        <button
          className="md:hidden focus:outline-none p-2 rounded-lg hover:bg-white/10 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gradient-to-b from-blue-700 to-indigo-800 py-4 px-4 space-y-2">
          <Link
            to="/"
            className={`block px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
              isActive("/")
                ? "bg-white text-blue-600"
                : "hover:bg-white/10"
            }`}
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/add-book"
            className={`block px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
              isActive("/add-book")
                ? "bg-white text-blue-600"
                : "hover:bg-white/10"
            }`}
            onClick={() => setIsOpen(false)}
          >
            Add Book
          </Link>
          <Link
            to="/about"
            className={`block px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
              isActive("/about")
                ? "bg-white text-blue-600"
                : "hover:bg-white/10"
            }`}
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>
          <button
            className="w-full text-left px-4 py-3 mt-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition-all duration-200"
            onClick={() => setIsOpen(false)}
          >
            Login
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
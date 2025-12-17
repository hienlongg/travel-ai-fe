import { useState } from "react";
import logo from "@/assets/logo.png";
import { useAuth } from "@/app/providers/AuthProvider";
import userIcon from "@/assets/userIcon.png";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const avatarSrc = user?.avatar || userIcon;

  return (
    <div className="fixed inset-x-0 top-4 z-50 flex justify-center">
      <nav
        className="
          inline-flex items-center justify-between gap-8
          px-8 sm:px-10 py-3
          bg-gradient-to-r from-neutral-200/60 via-neutral-100/25 to-neutral-200/60
          backdrop-blur
          rounded-full
          border border-neutral-200/80
          shadow-lg 
        "
      >
        <div className="sm:px-6 w-full">
          <div className="flex justify-between items-center w-full gap-4">
            {/* Logo */}
            <div className="flex items-center mr-8">
              <a href="/" className="flex items-center gap-2">
                <img src={logo} alt="logo" className="h-8 sm:h-10 md:h-12" />
              </a>
            </div>

            {/* Menu desktop */}
            <div className="hidden md:flex flex-1 justify-center gap-10 items-center">
              <a
                href="/aboutus"
                className="inline-block font-medium 
                          text-black hover:underline 
                          underline-offset-4"
              >
                About Us
              </a>

              <a
                href="/inspiration"
                className="inline-block font-medium 
                          text-black hover:underline 
                          underline-offset-4"
              >
                Inspiration
              </a>

              <a
                href="/chat"
                className="inline-block font-medium 
                          text-black hover:underline 
                          underline-offset-4"
              >
                Get started
              </a>

              {!user && (
                <>
                  <a
                    href="/login"
                    className="text-black hover:underline underline-offset-4 font-medium"
                  >
                    Login
                  </a>
                  <a
                    href="/register"
                    className="text-black hover:underline underline-offset-4 font-medium"
                  >
                    Sign Up
                  </a>
                </>
              )}

              {user && (
                <div className="flex items-center gap-6">
                  <a href="/dashboard" className="flex items-center gap-2">
                    <img
                      src={avatarSrc}
                      alt="User Avatar"
                      className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 rounded-full object-cover border border-gray-300"
                    />
                  </a>
                  <button
                    onClick={logout}
                    className="text-black-600 hover:underline underline-offset-4 font-medium"
                  >
                    Logout
                  </button>

                  {/* Dropdown menu */}
                  {userMenuOpen && (
                    <div
                      className="absolute right-0 top-full mt-3 w-40 bg-white 
                                  border border-gray-200 rounded-xl shadow-lg py-2 flex flex-col"
                    >
                      <a
                        href="/dashboard"
                        className="px-4 py-2 font-medium text-black 
                                hover:underline underline-offset-4"
                      >
                        View Profile
                      </a>

                      <button
                        onClick={logout}
                        className="px-4 py-2 text-left font-medium text-black
                                hover:underline underline-offset-4"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-black hover:bg-gray-100"
              onClick={() => setOpen((prev) => !prev)}
            >
              <span className="text-2xl leading-none">☰</span>
            </button>
          </div>

          {/* Menu mobile */}
          <div
            className={`md:hidden transition-all duration-200 ${
              open ? "max-h-80 opacity-100 py-3" : "max-h-0 opacity-0 py-0"
            }`}
          >
            <div className="flex flex-col gap-3 border-t border-gray-200 pt-3">
              <a
                href="/inspiration"
                className="inline-block font-medium 
                          text-black hover:underline 
                          underline-offset-4 text-center"
              >
                Inspiration
              </a>

              <a
                href="/aboutus"
                className="inline-block font-medium 
                          text-black hover:underline 
                          underline-offset-4 text-center"
              >
                About Us
              </a>

              {/* Mobile: only shows Login / Sign Up when not logged in */}
              {!user && (
                <>
                  <a
                    href="/login"
                    className="text-center text-black hover:underline underline-offset-4 font-medium"
                  >
                    Login
                  </a>
                  <a
                    href="/register"
                    className="text-center text-black hover:underline underline-offset-4 font-medium"
                  >
                    Sign Up
                  </a>
                </>
              )}

              {/* Mobile logged-in*/}
              {user && (
                <div className="flex flex-col items-center gap-2">
                  <span className="font-medium text-black">
                    {/* Hiển thị Email hoặc Name */}
                    {user.email || user.name}
                  </span>
                  <a href="/dashboard">
                    <img
                      src={avatarSrc}
                      alt="User Avatar"
                      className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover border border-gray-300"
                    />
                  </a>
                  <button
                    onClick={logout}
                    className="text-red-600 hover:underline underline-offset-4 font-medium"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}

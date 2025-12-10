import { useState } from "react";
import logo from "@/assets/logo.png";
import { useAuth } from "@/app/providers/AuthProvider";
import userIcon from "@/assets/userIcon.png";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();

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
                <img
                  src={logo}
                  alt="logo"
                  className="h-8 sm:h-10 md:h-12"
                />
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

              {/* Only show Login / Sign Up when not logged in */}
              {!user && (
                <>
                  <a
                    href="/login"
                    className="inline-block font-medium 
                              text-black hover:underline 
                              underline-offset-4"
                  >
                    Login
                  </a>

                  <a
                    href="/register"
                    className="inline-block font-medium 
                              text-black hover:underline 
                              underline-offset-4"
                  >
                    Sign Up
                  </a>
                </>
              )}

              {/* If logged in: Create + Avatar with dropdown */}
              {user && (
                <div className="flex items-center gap-6 relative">
                  <a
                    href="/create"
                    className="px-5 py-2.5 bg-black text-white font-semibold 
                               rounded-full hover:bg-gray-800 transition-colors"
                  >
                    Create
                  </a>

                  {/* Avatar button */}
                  <button
                    type="button"
                    onClick={() => setUserMenuOpen((prev) => !prev)}
                    className="flex items-center focus:outline-none"
                  >
                    <img
                      src={userIcon}
                      alt="userIcon"
                      className="h-8 sm:h-10 md:h-12 rounded-full border border-transparent hover:border-gray-300 transition-colors"
                    />
                  </button>

                  {/* Dropdown menu */}
                  {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-3 w-40 bg-white 
                                  border border-gray-200 rounded-xl shadow-lg py-2 flex flex-col">
                    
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

            {/* Toggle mobile */}
            <button
              className="inline-flex items-center 
                        justify-center rounded-md 
                        p-2 text-black 
                        hover:bg-gray-100 md:hidden"
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle navigation"
            >
              <span className="text-2xl leading-none">☰</span>
            </button>
          </div>

          {/* Menu mobile */}
          <div
            className={`md:hidden transition-all duration-200
              ${open ? "max-h-80 opacity-100 py-3" : "max-h-0 opacity-0 py-0"}
            `}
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
                    className="inline-block font-medium 
                              text-black hover:underline 
                              underline-offset-4 text-center"
                  >
                    Login
                  </a>

                  <a
                    href="/register"
                    className="inline-block font-medium 
                              text-black hover:underline 
                              underline-offset-4 text-center"
                  >
                    Sign Up
                  </a>
                </>
              )}

              {/* Mobile logged-in*/}
              {user && (
                <div className="flex flex-col items-center gap-2">
                  <a href="/dashboard" className="flex items-center gap-2">
                    <img
                      src={userIcon}
                      alt="userIcon"
                      className="h-8 sm:h-10 md:h-12 rounded-full"
                    />
                  </a>

                  <button
                    onClick={logout}
                    className="inline-block font-medium 
                              text-black hover:underline 
                              underline-offset-4"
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

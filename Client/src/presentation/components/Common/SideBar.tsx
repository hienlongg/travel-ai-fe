import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  MessageSquare,
  BookHeart,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  PlusSquare,
  Heart,
  User,
  LogOut,
} from "lucide-react";
import { useAuth } from "../../../app/providers/AuthProvider";
import LoginModal from "../Auth/LoginModal";
import RegisterModal from "../Auth/RegisterModal";

interface SidebarItemProps {
  icon: React.ReactElement;
  label: string;
  badgeCount?: number;
  isActive?: boolean;
  isCollapsed: boolean;
  onClick?: () => void;
}

/*
- SidebarItem Component
- Renders an individual menu item in the sidebar with icon, label, and optional badge
- Shows tooltip when sidebar is collapsed
*/
const SidebarItem: React.FC<SidebarItemProps> = ({
  icon,
  label,
  badgeCount,
  isActive = false,
  isCollapsed,
  onClick,
}) => {
  return (
    <div
      className={`relative group flex items-center 
                  cursor-pointer rounded-lg 
                  transition-all duration-200 
        ${isActive ? "bg-gray-100" : "hover:bg-gray-50"} 
        ${isCollapsed ? "justify-center px-2 py-3" : "px-4 py-3"}`}
      onClick={onClick}
    >
      {/* Icon */}
      <div className="text-black">
        {React.cloneElement(icon as any, { strokeWidth: 2.5, size: 24 })}
      </div>

      {/* Label and Badge (shown when expanded) */}
      {!isCollapsed && (
        <>
          <span
            className={`ml-4 flex-1 text-base font-bold 
                        whitespace-nowrap overflow-hidden 
                        transition-opacity duration-300 
              ${isActive ? "text-black" : "text-gray-700"}`}
          >
            {label}
          </span>
          {badgeCount !== undefined && badgeCount > 0 && (
            <span
              className="bg-gray-200 text-gray-700 
                         text-xs font-bold px-2 
                         py-0.5 rounded-full"
            >
              {badgeCount}
            </span>
          )}
        </>
      )}

      {/* Tooltip (shown when collapsed) */}
      {isCollapsed && (
        <div
          className="absolute left-full top-1/2 ml-3 
                      -translate-y-1/2 hidden 
                      group-hover:flex items-center z-50"
        >
          <div
            className="w-0 h-0 border-y-[6px] border-y-transparent 
                        border-r-[8px] border-r-gray-900"
          />
          <div
            className="bg-gray-900 text-white text-sm 
                        font-medium px-3 py-2 rounded-md 
                        shadow-lg whitespace-nowrap"
          >
            {label}
          </div>
        </div>
      )}
    </div>
  );
};

interface SidebarProps {
  onModalChange?: (isOpen: boolean) => void;
}

/*
- Sidebar Component
- Main navigation sidebar with collapsible menu, user profile, and authentication modals
- Can be used in both ChatbotPage and TravelLogPage
*/
const Sidebar: React.FC<SidebarProps> = ({ onModalChange }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeItem, setActiveItem] = useState("Chats");
  const [isCollapsed, setIsCollapsed] = useState(false);

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  /*
  - Notify parent component when modal state changes
  */
  useEffect(() => {
    if (onModalChange) {
      onModalChange(isLoginOpen || isRegisterOpen);
    }
  }, [isLoginOpen, isRegisterOpen, onModalChange]);

  const menuItems = [
    { icon: <MessageSquare />, label: "Chat", path: "/chat" },
    { icon: <BookHeart />, label: "TravelLog", path: "/travellog" },
    { icon: <Heart />, label: "Saved", path: "/saved" },
    { icon: <Lightbulb />, label: "Inspiration", path: "/inspiration" },
    { icon: <User />, label: "Dashboard", path: "/dashboard" },
    { icon: <PlusSquare />, label: "Create", path: "/create" },
  ];

  const handleMenuItemClick = (label: string, path?: string) => {
    setActiveItem(label);
    if (path) navigate(path);
  };

  return (
    <>
      <button
        onClick={() => setIsMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-[1900] 
                   bg-white p-2 rounded-lg shadow-md border border-gray-200
                   text-gray-700 hover:text-black"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* MOBILE OVERLAY */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[2900] md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <div
        className={`h-screen bg-white flex flex-col 
                     border-r border-gray-200 transition-all 
                     duration-300 ease-in-out 
                     fixed inset-y-0 left-0 z-[3000] md:relative md:z-auto
                     md:translate-x-0 
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
          ${isCollapsed ? "md:w-20" : "md:w-64"}
          w-64`}
      >
        {/* Logo (clickable) */}
        <button
          onClick={() => navigate('/')}
          className={`font-bold text-2xl text-gray-800 
                      whitespace-nowrap overflow-hidden 
                      text-left transition-all duration-300 
            ${isCollapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'}
            hover:text-black`}
        >
          {/* Logo (clickable) */}
          <button
            onClick={() => navigate("/")}
            className={`font-bold text-2xl text-gray-800 
                        whitespace-nowrap overflow-hidden 
                        text-left transition-all duration-300 
              ${isCollapsed ? "md:w-0 md:opacity-0" : "w-auto opacity-100"}
              hover:text-black`}
          >
            VoyAIage
          </button>

          {/* Collapse toggle (Desktop) / Close (Mobile) */}
          <div className="flex items-center">
            {/* Mobile Close Button */}
            <button
              onClick={() => setIsMobileOpen(false)}
              className="md:hidden text-gray-400 hover:text-gray-600 mr-2"
            >
              <ChevronLeft />
            </button>

            {/* Desktop Collapse Button */}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden md:block text-gray-400 hover:text-gray-600 
                           focus:outline-none p-1 rounded-full 
                           hover:bg-gray-100 transition-transform"
            >
              {isCollapsed ? <ChevronRight /> : <ChevronLeft />}
            </button>
          </div>
        </div>

        {/* MENU LIST */}
        <nav
          className={`flex-1 px-2 py-4 space-y-1 
            ${
              isCollapsed
                ? "md:overflow-visible"
                : "overflow-y-auto overflow-x-hidden"
            }`}
        >
          {menuItems.map((item) => (
            <SidebarItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              isActive={activeItem === item.label}
              isCollapsed={isCollapsed} // Only affects desktop visual
              onClick={() => handleMenuItemClick(item.label, item.path)}
            />
          ))}
        </nav>

        {/* VERTICAL LOGO (shown when collapsed on desktop) */}
        <div
          className={`absolute bottom-10 left-0 w-full 
                      justify-center hidden md:flex
                      transition-all duration-500 
            ${
              isCollapsed
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-0"
            }`}
        >
          <button
            onClick={() => navigate("/")}
            className="text-3xl font-bold text-gray-800 tracking-wider whitespace-nowrap 
                       origin-center -rotate-90 
                       hover:text-black transition-colors"
          >
            VoyAIage
          </button>
        </div>

        {/* FOOTER - User Profile or Auth Buttons */}
        <div
          className={`border-t border-gray-200 p-4 ${
            isCollapsed ? "md:flex md:justify-center" : ""
          }`}
        >
          {user ? (
            <div
              className={`flex items-center ${
                isCollapsed ? "md:justify-center" : "justify-between"
              }`}
            >
              <div className={`flex-1 ${isCollapsed ? "md:hidden" : "block"}`}>
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {user.email}
                </p>
              </div>

              <button
                onClick={() => logout()}
                className="text-gray-400 hover:text-red-600 transition-colors p-2 rounded-lg hover:bg-gray-100"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <div className={`flex gap-2 ${isCollapsed ? "md:flex-col" : ""}`}>
              <button
                onClick={() => setIsLoginOpen(true)}
                className={`flex-1 px-3 py-2 text-sm font-semibold text-black border-2 border-black rounded-lg hover:bg-gray-100 transition-colors ${
                  isCollapsed ? "md:text-xs" : ""
                }`}
              >
                {isCollapsed ? (
                  <span className="hidden md:inline">Log in</span>
                ) : (
                  "Log in"
                )}
                {isCollapsed && <span className="md:hidden">Log in</span>}
              </button>
              <button
                onClick={() => setIsRegisterOpen(true)}
                className={`flex-1 px-3 py-2 text-sm font-semibold text-white bg-black rounded-lg hover:bg-gray-800 transition-colors ${
                  isCollapsed ? "md:text-xs" : ""
                }`}
              >
                {isCollapsed ? (
                  <span className="hidden md:inline">Sign up</span>
                ) : (
                  "Sign up"
                )}
                {isCollapsed && <span className="md:hidden">Sign up</span>}
              </button>
            </div>
          )}
        </div>

        {/* Authentication Modals */}
        {isLoginOpen && (
          <LoginModal
            isOpen={isLoginOpen}
            onClose={() => setIsLoginOpen(false)}
            onSwitchToRegister={() => {
              setIsLoginOpen(false);
              setIsRegisterOpen(true);
            }}
          />
        )}
        {isRegisterOpen && (
          <RegisterModal
            isOpen={isRegisterOpen}
            onClose={() => setIsRegisterOpen(false)}
            onSwitchToLogin={() => {
              setIsRegisterOpen(false);
              setIsLoginOpen(true);
            }}
          />
        )}
      </div>

      {/* Authentication Modals */}
      {isLoginOpen && (
        <LoginModal
          isOpen={isLoginOpen}
          onClose={() => setIsLoginOpen(false)}
          onSwitchToRegister={() => {
            setIsLoginOpen(false);
            setIsRegisterOpen(true);
          }}
        />
      )}
      {isRegisterOpen && (
        <RegisterModal
          isOpen={isRegisterOpen}
          onClose={() => setIsRegisterOpen(false)}
          onSwitchToLogin={() => {
            setIsRegisterOpen(false);
            setIsLoginOpen(true);
          }}
        />
      )}
    </div>
  );
};

export default Sidebar;

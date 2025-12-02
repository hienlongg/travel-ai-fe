import React, { useState } from 'react';
import {
  MessageSquare, Search, Heart, Briefcase, Bell, Send, SquarePlus, ChevronLeft, ChevronRight
} from 'lucide-react';

// Import cả 2 Modal
import LoginModal from '../LoginPage/LoginModal'; 
import RegisterModal from '../LoginPage/RegisterModal';

interface SidebarItemProps {
  icon: React.ReactElement;
  label: string;
  badgeCount?: number;
  isActive?: boolean;
  isCollapsed: boolean;
  onClick?: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  icon,
  label,
  badgeCount,
  isActive = false,
  isCollapsed,
  onClick
}) => {
  return (
    <div
      className={`relative group flex items-center cursor-pointer rounded-lg transition-all duration-200
        ${isActive ? 'bg-gray-100' : 'hover:bg-gray-50'}
        ${isCollapsed ? 'justify-center px-2 py-3' : 'px-4 py-3'} 
      `}
      onClick={onClick}
    >
      <div className="text-black">
        {React.cloneElement(icon as any, { strokeWidth: 2.5, size: 24 })}
      </div>
      {!isCollapsed && (
        <>
          <span className={`ml-4 flex-1 text-base font-bold whitespace-nowrap overflow-hidden transition-opacity duration-300 ${isActive ? 'text-black' : 'text-gray-700'}`}>
            {label}
          </span>
          {badgeCount !== undefined && badgeCount > 0 && (
            <span className="bg-gray-200 text-gray-700 text-xs font-bold px-2 py-0.5 rounded-full">
              {badgeCount}
            </span>
          )}
        </>
      )}
      {isCollapsed && (
        <div className="absolute left-full top-1/2 ml-3 -translate-y-1/2 hidden group-hover:flex items-center z-50">
           <div className="w-0 h-0 border-y-[6px] border-y-transparent border-r-[8px] border-r-gray-900"></div>
           <div className="bg-gray-900 text-white text-sm font-medium px-3 py-2 rounded-md shadow-lg whitespace-nowrap">
             {label}
           </div>
        </div>
      )}
    </div>
  );
};

const Sidebar: React.FC = () => {
  const [activeItem, setActiveItem] = useState('Chats');
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  // State quản lý 2 Modal
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  // Hàm chuyển đổi: Tắt Login, Mở Register
  const switchToRegister = () => {
    setIsLoginOpen(false);
    setIsRegisterOpen(true);
  };

  // Hàm chuyển đổi: Tắt Register, Mở Login
  const switchToLogin = () => {
    setIsRegisterOpen(false);
    setIsLoginOpen(true);
  };

  const menuItems = [
    { icon: <MessageSquare />, label: 'Chats'},
    { icon: <Search />, label: 'Explore' },
    { icon: <Heart />, label: 'Saved' },
    { icon: <Briefcase />, label: 'Trips' },
    { icon: <Bell />, label: 'Updates' },
    { icon: <Send />, label: 'Inspiration' },
    { icon: <SquarePlus />, label: 'Create' },
  ];

  return (
    <div className={`h-screen bg-white flex flex-col border-r border-gray-200 transition-all duration-500 ease-in-out relative ${isCollapsed ? 'w-20' : 'w-64'}`}>
      {/* HEADER */}
      <div className={`flex items-center h-16 transition-all duration-300 px-4 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        <div className={`font-bold text-2xl text-gray-800 whitespace-nowrap overflow-hidden transition-all duration-300 ${isCollapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'}`}>
            VoyAIage
        </div>
        <button onClick={() => setIsCollapsed(!isCollapsed)} className="text-gray-400 hover:text-gray-600 focus:outline-none p-1 rounded-full hover:bg-gray-100 transition-transform">
           {isCollapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>
      </div>

      {/* MENU LIST */}
      <nav className={`flex-1 px-2 py-4 space-y-1 ${isCollapsed ? 'overflow-visible' : 'overflow-y-auto overflow-x-hidden'}`}>
        {menuItems.map((item) => (
          <SidebarItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            isActive={activeItem === item.label}
            isCollapsed={isCollapsed}
            onClick={() => setActiveItem(item.label)}
          />
        ))}
      </nav>

      {/* LOGO DỌC */}
      <div className={`absolute bottom-50 left-0 w-full flex justify-center pointer-events-none transition-all duration-500 ${isCollapsed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-50'}`}>
          <span className="text-3xl font-bold text-gray-800 tracking-wider whitespace-nowrap origin-center -rotate-90">VoyAIage</span>
      </div>

      {/* FOOTER */}
      <div className="p-4 border-t border-gray-100 z-10 bg-white w-full">
      <div className={`flex items-start justify-between transition-all duration-300 ${isCollapsed ? "flex-col items-center" : "flex-row"}`}>
          {/* Left (Avatar + Info) */}
          <div className="flex items-start gap-3 min-w-0 flex-1">
            {/* Avatar - Click để mở Login */}
            <div 
              onClick={() => setIsLoginOpen(true)}
              className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0 cursor-pointer hover:bg-sky-200 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>

            {/* Info */}
            {!isCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-semibold text-gray-800 truncate">Traveler</span>
                <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-gray-600 mt-1">
                  <span className="cursor-pointer hover:underline">Company</span><span>·</span>
                  <span className="cursor-pointer hover:underline">Contact</span><span>·</span>
                  <span className="cursor-pointer hover:underline">Help</span><span>·</span>
                  <span className="cursor-pointer hover:underline">Terms</span><span>·</span>
                  <span className="cursor-pointer hover:underline">Privacy</span>
                </div>
                <span className="text-xs text-gray-400 mt-2">© 2025 TheAIage, Inc.</span>
              </div>
            )}
          </div>
          {/* Three-dot menu */}
          {!isCollapsed && (
            <button className="text-gray-600 hover:text-gray-900 ml-2 flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <circle cx="5" cy="12" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="19" cy="12" r="1.5" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* --- PHẦN MODAL --- */}
      
      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onSwitchToRegister={switchToRegister} 
      />

      {/* Register Modal */}
      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onSwitchToLogin={switchToLogin} 
      />

    </div>
  );
};

export default Sidebar;
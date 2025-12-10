import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MessageSquare, BookHeart, ChevronLeft, ChevronRight,
  Lightbulb, PlusSquare, Heart, User
} from 'lucide-react';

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
  onClick
}) => {
  return (
    <div
      className={`relative group flex items-center 
                  cursor-pointer rounded-lg 
                  transition-all duration-200 
        ${isActive ? 'bg-gray-100' : 'hover:bg-gray-50'} 
        ${isCollapsed ? 'justify-center px-2 py-3' : 'px-4 py-3'}`}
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
              ${isActive ? 'text-black' : 'text-gray-700'}`}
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
  /*
  - Optional callback to notify parent component when modal state changes
  - Used by TravelLogPage to adjust z-index when modals are open
  */
  onModalChange?: (isOpen: boolean) => void;
}

/*
- Sidebar Component
- Main navigation sidebar with collapsible menu, user profile, and authentication modals
- Can be used in both ChatbotPage and TravelLogPage
*/
const Sidebar: React.FC<SidebarProps> = ({ onModalChange }) => {
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState('Chats');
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

  const switchToRegister = () => {
    setIsLoginOpen(false);
    setIsRegisterOpen(true);
  };

  const switchToLogin = () => {
    setIsRegisterOpen(false);
    setIsLoginOpen(true);
  };

  const menuItems = [
    { icon: <MessageSquare />, label: 'Chat', path: '/chat' },
    { icon: <BookHeart />, label: 'TravelLog', path: '/travellog' },
    { icon: <Heart />, label: 'Saved', path: '/saved' },
    { icon: <Lightbulb />, label: 'Inspiration', path: '/inspiration' },
    { icon: <User />, label: 'Dashboard', path: '/dashboard' },
    { icon: <PlusSquare />, label: 'Create', path: '/create' },
  ];

  const handleMenuItemClick = (label: string, path?: string) => {
    setActiveItem(label);
    if (path) navigate(path);
  };

  return (
    <div
      className={`h-screen bg-white flex flex-col 
                   border-r border-gray-200 transition-all 
                   duration-500 ease-in-out relative 
        ${isCollapsed ? 'w-20' : 'w-64'}`}
    >
      {/* HEADER */}
      <div
        className={`flex items-center h-16 transition-all duration-300 px-4 
          ${isCollapsed ? 'justify-center' : 'justify-between'}`}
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
          VoyAIage
        </button>

        {/* Collapse toggle */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-gray-400 hover:text-gray-600 
                     focus:outline-none p-1 rounded-full 
                     hover:bg-gray-100 transition-transform"
        >
          {isCollapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>
      </div>

      {/* MENU LIST */}
      <nav
        className={`flex-1 px-2 py-4 space-y-1 
          ${
            isCollapsed
              ? 'overflow-visible'
              : 'overflow-y-auto overflow-x-hidden'
          }`}
      >
        {menuItems.map((item) => (
          <SidebarItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            isActive={activeItem === item.label}
            isCollapsed={isCollapsed}
            onClick={() => handleMenuItemClick(item.label, item.path)}
          />
        ))}
      </nav>

      {/* VERTICAL LOGO (shown when collapsed) */}
      <div
        className={`absolute bottom-10 left-0 w-full 
                    flex justify-center 
                    transition-all duration-500 
          ${isCollapsed ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-0'}`}
      >
        <button
          onClick={() => navigate('/')}
          className="text-3xl font-bold text-gray-800 tracking-wider whitespace-nowrap 
                     origin-center -rotate-90 
                     hover:text-black transition-colors"
        >
          VoyAIage
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

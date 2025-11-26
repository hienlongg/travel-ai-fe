import React, { useState } from 'react';
import {
  MessageSquare,
  Search,
  Heart,
  Briefcase,
  Bell,
  Send,
  SquarePlus,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'; {/* npm install lucide-react */}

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

      {/* Tooltip khi đóng sidebar */}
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
    <div 
      className={`h-screen bg-white flex flex-col border-r border-gray-200 transition-all duration-500 ease-in-out relative
        ${isCollapsed ? 'w-20' : 'w-64'}
      `}
    >
      {/* HEADER */}
      <div className={`flex items-center h-16 transition-all duration-300 px-4
        ${isCollapsed ? 'justify-center' : 'justify-between'}`}
      >
        <div className={`font-bold text-2xl text-gray-800 whitespace-nowrap overflow-hidden transition-all duration-300
            ${isCollapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'}
        `}>
            VoyAIage
        </div>

        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-gray-400 hover:text-gray-600 focus:outline-none p-1 rounded-full hover:bg-gray-100 transition-transform"
        >
           {isCollapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>
      </div>

      {/* MENU LIST */}
      <nav className={`flex-1 px-2 py-4 space-y-1 
          ${isCollapsed ? 'overflow-visible' : 'overflow-y-auto overflow-x-hidden'}`
      }>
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
      <div className={`absolute bottom-50 left-0 w-full flex justify-center pointer-events-none transition-all duration-500
          ${isCollapsed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-50'}
      `}>
          <span className="text-3xl font-bold text-gray-800 tracking-wider whitespace-nowrap origin-center -rotate-90">
            VoyAIage
          </span>
      </div>

      {/* FOOTER */}
      <div className="p-4 border-t border-gray-100 z-10 bg-white">
        <button 
          className={`bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold rounded-full focus:outline-none transition-all duration-300 flex items-center justify-center
            ${isCollapsed ? 'w-10 h-10 p-0 mx-auto' : 'w-full py-3 px-4 gap-2'}
          `}
        >
           <SquarePlus size={isCollapsed ? 24 : 20} strokeWidth={2.5} /> 
           {!isCollapsed && <span>New chat</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
import React from 'react';

interface SidebarProps {
  children?: React.ReactNode;
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  children,
  className = ''
}) => {
  return (
    <div
      className={`bg-white border-t border-l border-gray-200 w-[327.25px] h-[706px] px-4 ${className}`}
    >
      {children}
    </div>
  );
};

import React from 'react';
import { theme } from '../config/theme';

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
      className={`${theme.colors.background.white} border-t lg:border-l ${theme.colors.border.gray200} w-full lg:w-[327.25px] h-auto  px-4 ${className}`}
    >
      {children}
    </div>
  );
};

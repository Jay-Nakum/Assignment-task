import React from 'react';
import { theme } from '../config/theme';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = ''
}) => {
  return (
    <div className={`w-full max-w-[1152px] ${theme.colors.background.white} rounded-none lg:rounded-[15px] mx-auto min-h-screen lg:min-h-0 lg:h-auto pb-[10px] ${className}`}>
      {children}
    </div>
  );
};

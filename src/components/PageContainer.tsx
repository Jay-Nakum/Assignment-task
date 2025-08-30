'use client';

import React from 'react';
import { theme } from '../config/theme';

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export const PageContainer: React.FC<PageContainerProps> = ({
  children,
  className = ''
}) => {
  return (
    <div className={`min-h-screen ${theme.colors.background.main} lg:flex lg:items-center lg:justify-center px-4 py-2 lg:p-8 ${className}`}>
      {children}
    </div>
  );
};

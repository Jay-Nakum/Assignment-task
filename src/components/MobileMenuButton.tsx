'use client';

import React from 'react';
import { Button } from './Button';

interface MobileMenuButtonProps {
  onClick: () => void;
  className?: string;
}

export const MobileMenuButton: React.FC<MobileMenuButtonProps> = ({
  onClick,
  className = ''
}) => {
  return (
    <Button
      variant="icon"
      onClick={onClick}
      className={`lg:hidden p-2 rounded-md hover:bg-gray-100 ${className}`}
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </Button>
  );
};

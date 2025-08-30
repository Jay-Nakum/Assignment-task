'use client';

import React from 'react';
import { Button } from './Button';

interface MobileCloseButtonProps {
  onClick: () => void;
  className?: string;
}

export const MobileCloseButton: React.FC<MobileCloseButtonProps> = ({
  onClick,
  className = ''
}) => {
  return (
    <Button
      variant="icon"
      onClick={onClick}
      className={`p-2 rounded-md hover:bg-gray-100 ${className}`}
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    </Button>
  );
};

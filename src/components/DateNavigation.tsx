'use client';

import React from 'react';
import { Typography } from './Typography';

interface DateNavigationProps {
  text: string;
  showArrow?: boolean;
  onClick?: () => void;
  width?: string;
  height?: string;
  className?: string;
}

export const DateNavigation: React.FC<DateNavigationProps> = ({
  text,
  showArrow = true,
  onClick,
  width = '158.44px',
  height = '28px',
  className = ''
}) => {
  return (
    <span
      className={`flex items-center cursor-pointer py-1 gap-1 ${className}`}
      style={{
        width: width,
        height: height
      }}
      onClick={onClick}
    >
      {showArrow && (
        <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 9L1 5L5 1" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
      <Typography variant="semibold" className="text-gray-800">
        {text}
      </Typography>
    </span>
  );
};

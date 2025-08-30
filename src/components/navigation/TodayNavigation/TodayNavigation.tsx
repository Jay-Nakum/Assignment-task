'use client';

import React from 'react';
import { Button } from '../../ui/Button';
import { theme } from '../../../config/theme';

interface TodayNavigationProps {
  onPrevious?: () => void;
  onNext?: () => void;
  className?: string;
}

export const TodayNavigation: React.FC<TodayNavigationProps> = ({
  onPrevious,
  onNext,
  className = ''
}) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Previous button */}
      <Button
        variant="icon"
        onClick={onPrevious}
        className="w-8 h-8 rounded hover:bg-gray-100"
      >
        <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 9L1 5L5 1" stroke={theme.colors.raw.gray500} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </Button>

      {/* Today text */}
      <span className="text-sm font-medium text-gray-700 px-2">
        Today
      </span>

      {/* Next button */}
      <Button
        variant="icon"
        onClick={onNext}
        className="w-8 h-8 rounded hover:bg-gray-100"
      >
        <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg" className="rotate-180">
          <path d="M5 9L1 5L5 1" stroke={theme.colors.raw.gray500} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </Button>
    </div>
  );
};

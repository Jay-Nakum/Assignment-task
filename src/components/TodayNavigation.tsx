'use client';

import React from 'react';
import { theme } from '../config/theme';
import { Button } from './Button';

interface TodayNavigationProps {
  onPrevious?: () => void;
  onNext?: () => void;
  onToday?: () => void;
  className?: string;
}

export const TodayNavigation: React.FC<TodayNavigationProps> = ({
  onPrevious,
  onNext,
  onToday,
  className = ''
}) => {
  return (
    <div
      className={`flex items-center border ${theme.colors.border.medium} rounded ${className}`}
      style={{
        width: '100.03569793701172px',
        height: '24px',
        gap: '1px',
        backgroundColor: theme.colors.raw.buttonActive
      }}
    >
      {/* Previous button */}
      <Button
        variant="icon"
        onClick={onPrevious}
      >
        <svg width="4" height="8" viewBox="0 0 4 8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 7L1 4L3 1" stroke={theme.colors.raw.gray500} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </Button>

      {/* Today button */}
      <Button
        variant="normal"
        onClick={onToday}
        className={`flex items-center justify-center h-full px-2 ${theme.typography.fontSize.xs} ${theme.typography.fontWeight.normal} ${theme.colors.text.secondary} hover:bg-gray-50 flex-1`}
      >
        Today
      </Button>

      {/* Next button */}
      <Button
        variant="icon"
        onClick={onNext}
      >
        <svg width="4" height="8" viewBox="0 0 4 8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 1L3 4L1 7" stroke={theme.colors.raw.gray500} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </Button>
    </div>
  );
};

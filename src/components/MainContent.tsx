import React from 'react';
import { Navbar } from './Navbar';
import { ScheduleGrid } from './ScheduleGrid';
import { theme } from '../config/theme';

interface MainContentProps {
  className?: string;
}

export const MainContent: React.FC<MainContentProps> = ({
  className = ''
}) => {
  return (
    <div
      className={`${theme.colors.background.white} border-t ${theme.colors.border.gray200} w-full   flex flex-col ${className}`}
    >
      <Navbar />
      <div className="flex-1 overflow-hidden schedule-grid">
        <ScheduleGrid />
      </div>
    </div>
  );
};

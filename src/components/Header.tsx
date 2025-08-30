import React from 'react';
import { DateNavigation } from './DateNavigation';
import { TabList } from './TabList';

interface HeaderProps {
  children?: React.ReactNode;
  className?: string;
  dateText?: string;
  onDateClick?: () => void;
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
}

const defaultTabs = [
  { id: 'events', label: 'Events' },
  { id: 'team-view', label: 'Team View' },
  { id: 'team-tracking', label: 'Team Tracking' }
];

export const Header: React.FC<HeaderProps> = ({
  children,
  className = '',
  dateText = 'November 2024',
  onDateClick,
  activeTab = 'team-view',
  onTabChange
}) => {
  return (
    <div className={`w-full py-[10px] px-4 flex items-center ${className}`}>
      <div className="flex-1">
        <DateNavigation
          text={dateText}
          onClick={onDateClick}
        />
      </div>

      <div className="flex-1 flex justify-center">
        <TabList
          tabs={defaultTabs}
          activeTab={activeTab}
          onTabChange={onTabChange}
        />
      </div>

      <div className="flex-1 flex justify-end">
        {children && (
          <div className="flex items-center">
            {children}
          </div>
        )}
      </div>
    </div>
  );
};

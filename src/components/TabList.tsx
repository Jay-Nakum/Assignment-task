'use client';

import React from 'react';
import { Button } from './Button';
import { Typography } from './Typography';

interface Tab {
  id: string;
  label: string;
}

interface TabListProps {
  tabs: Tab[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
  className?: string;
}

export const TabList: React.FC<TabListProps> = ({
  tabs,
  activeTab,
  onTabChange,
  className = ''
}) => {
  return (
    <div className={`flex items-center gap-[10px] ${className}`}>
      {tabs.map((tab) => (
        <Button
          key={tab.id}
          variant={activeTab === tab.id ? 'active' : 'normal'}
          onClick={() => onTabChange?.(tab.id)}
        >
          {tab.label}
        </Button>
      ))}
    </div>
  );
};

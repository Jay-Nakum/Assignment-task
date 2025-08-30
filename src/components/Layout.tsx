'use client';

import React from 'react';
import { MainContent } from './MainContent';
import { Sidebar } from './Sidebar';
import { JobList } from './JobList';
import { MobileSidebarHeader } from './MobileSidebarHeader';
import { TabList } from './TabList';
import { Button } from './Button';

interface LayoutProps {
  isMobileSidebarOpen: boolean;
  onCloseMobileSidebar: () => void;
  activeTab: string;
  tabs: Array<{ id: string; label: string }>;
  onTabChange: (tabId: string) => void;
  className?: string;
}

export const Layout: React.FC<LayoutProps> = ({
  isMobileSidebarOpen,
  onCloseMobileSidebar,
  activeTab,
  tabs,
  onTabChange,
  className = ''
}) => {
  return (
    <div className={`lg:flex ${className}`}>
      {/* Main content - full width on mobile/tablet */}
      <div className="lg:order-1">
        <MainContent className='!h-[600px]' />
      </div>

      {/* Sidebar - mobile/tablet drawer or desktop sidebar */}
      <div className={`
        lg:order-2
        ${isMobileSidebarOpen ? 'mobile-sidebar open' : 'mobile-sidebar'}
        lg:relative lg:translate-x-0 lg:w-auto lg:block
      `}>
        <Sidebar className="!h-full">
          <div className="flex flex-col h-full">
            {/* Mobile/tablet close button */}
            <MobileSidebarHeader
              title="Jobs"
              onClose={onCloseMobileSidebar}
            />

            {/* Tab List - Assigned/Unassigned */}
            <div className="flex justify-center pt-4 pb-4">
              <TabList
                tabs={tabs}
                activeTab={activeTab}
                onTabChange={onTabChange}
              />
            </div>

       
              <Button
                variant="active"
                onClick={() => console.log('Assign All clicked')}
                className="w-full"
              >
                Assign All
              </Button>
        

            {/* Job list content */}
            <div className="flex-1 overflow-y-auto">
              <JobList />
            </div>
          </div>
        </Sidebar>
      </div>
    </div>
  );
};

'use client';
import React, { useState } from 'react';
import { Card } from '@/components/Card';
import { Header } from '@/components/Header';
import { Layout } from '@/components/Layout';
import { PageContainer } from '@/components/PageContainer';
import { MobileOverlay } from '@/components/MobileOverlay';
import { MobileMenuButton } from '@/components/MobileMenuButton';
import { useMobileSidebar } from '@/hooks/useMobileSidebar';

export default function Home() {
  const [activeTab, setActiveTab] = useState('Unassigned');
  const { isMobileSidebarOpen, toggleMobileSidebar, closeMobileSidebar } = useMobileSidebar();

  const defaultTabs = [
    { id: 'Assigned', label: 'Assigned' },
    { id: 'Unassigned', label: 'Unassigned' },
  ];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    console.log('Tab changed to:', tabId);
  };

  return (
    <PageContainer>
      {/* Mobile/tablet overlay */}
      <MobileOverlay 
        isOpen={isMobileSidebarOpen}
        onClose={closeMobileSidebar}
      />
      
      <Card className='!h-[706px]'>
        <Header>
          {/* Mobile/tablet menu button */}
          <MobileMenuButton onClick={toggleMobileSidebar} />
        </Header>

        {/* Main layout */}
        <Layout
          isMobileSidebarOpen={isMobileSidebarOpen}
          onCloseMobileSidebar={closeMobileSidebar}
          activeTab={activeTab}
          tabs={defaultTabs}
          onTabChange={handleTabChange}
        />
      </Card>
    </PageContainer>
  );
}

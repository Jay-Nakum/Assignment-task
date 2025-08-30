'use client';

import React from 'react';
import { Select } from './Select';
import { TodayNavigation } from './TodayNavigation';
import { theme } from '../config/theme';

interface NavbarProps {
  className?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  className = ''
}) => {
  const teamOptions = [
    { value: 'team1', label: 'Team' },
    { value: 'team2', label: 'Team 2' },
    { value: 'team3', label: 'Team 3' }
  ];
  const statusOptions = [
    { value: 'Status', label: 'Status' },
    { value: 'team2', label: 'Team 2' },
    { value: 'team3', label: 'Team 3' }
  ];

  const dayOptions = [
    { value: '1 hour', label: '1 hour' },
    { value: '2 hour', label: '2 hour' },
    { value: '3 hour', label: '3 hour' }
  ];

  const assignedOptions = [
    { value: 'today', label: 'Day' },
    { value: 'week', label: 'Week' }
  ];

  const handleTeamChange = (value: string) => {
    console.log('Team selected:', value);
  };

  const handleStatusChange = (value: string) => {
    console.log('Status selected:', value);
  };

  const handleDayChange = (value: string) => {
    console.log('Day selected:', value);
  };

  const handleAssignedChange = (value: string) => {
    console.log('Assigned selected:', value);
  };

  return (
    <div className={`flex flex-col lg:flex-row items-start lg:items-center justify-between p-2 lg:p-4 ${theme.colors.background.white} border-b ${theme.colors.border.gray200} gap-2 lg:gap-0 ${className}`}>
      {/* Left side selects */}
      <div className="flex items-center gap-1 w-full lg:w-auto justify-start">
        <Select
          label="Status"
          options={statusOptions}
          onChange={handleStatusChange}
        />
        <Select
          label="Team"
          options={teamOptions}
          onChange={handleTeamChange}
        />
      </div>

      {/* Right side selects */}
      <div className="flex items-center gap-1 w-full lg:w-auto justify-end">
        <Select
          label="1 hour"
          options={dayOptions}
          onChange={handleDayChange}
        />
        <Select
          label="Day"
          options={assignedOptions}
          onChange={handleAssignedChange}
        />
        <TodayNavigation
          onPrevious={() => console.log('Previous clicked')}
          onNext={() => console.log('Next clicked')}
          onToday={() => console.log('Today clicked')}
        />
      </div>
    </div>
  );
};

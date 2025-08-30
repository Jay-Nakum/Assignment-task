import React from 'react';
import { Select } from '../../ui/Select';

interface NavbarProps {
  className?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  className = ''
}) => {
  const statusOptions = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' }
  ];

  const teamOptions = [
    { value: 'all', label: 'All' },
    { value: 'team1', label: 'Team 1' },
    { value: 'team2', label: 'Team 2' }
  ];

  const durationOptions = [
    { value: '1hour', label: '1 hour' },
    { value: '2hours', label: '2 hours' },
    { value: '4hours', label: '4 hours' }
  ];

  const dayOptions = [
    { value: 'today', label: 'Today' },
    { value: 'tomorrow', label: 'Tomorrow' },
    { value: 'week', label: 'This Week' }
  ];

  return (
    <div className={`bg-white border-b border-gray-200 w-full h-[50px] flex items-center justify-between px-6 ${className}`}>
      {/* Left side - Filters */}
      <div className="flex items-center gap-4">
        <Select 
          options={statusOptions}
          label="Status"
          onChange={(value) => console.log('Status changed:', value)}
        />
        <Select 
          options={teamOptions}
          label="Team"
          onChange={(value) => console.log('Team changed:', value)}
        />
      </div>

      {/* Right side - Time controls */}
      <div className="flex items-center gap-4">
        <Select 
          options={durationOptions}
          label="1 hour"
          onChange={(value) => console.log('Duration changed:', value)}
        />
        <Select 
          options={dayOptions}
          label="Day"
          onChange={(value) => console.log('Day changed:', value)}
        />
      </div>
    </div>
  );
};

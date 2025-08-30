import React from 'react';
import { DateNavigation } from '../../navigation/DateNavigation';
import { TodayNavigation } from '../../navigation/TodayNavigation';

interface HeaderProps {
  className?: string;
}

export const Header: React.FC<HeaderProps> = ({
  className = ''
}) => {
  return (
    <div className={`bg-white border-b border-gray-200 w-full h-[50px] flex items-center justify-between px-6 ${className}`}>
      {/* Left side - Date Navigation */}
      <div className="flex items-center gap-4">
        <DateNavigation 
          text="November 2024" 
          showArrow={true}
          onClick={() => console.log('Date navigation clicked')}
        />
      </div>

      {/* Right side - Today Navigation */}
      <div className="flex items-center">
        <TodayNavigation 
          onPrevious={() => console.log('Previous day')}
          onNext={() => console.log('Next day')}
        />
      </div>
    </div>
  );
};

'use client';

import React from 'react';
import { Typography } from './Typography';
import { Button } from './Button';
import { theme } from '../config/theme';

interface JobCardProps {
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  jobNumber: string;
  onAssign?: () => void;
  className?: string;
}

export const JobCard: React.FC<JobCardProps> = ({
  name,
  address,
  city,
  state,
  zipCode,
  jobNumber,
  onAssign,
  className = ''
}) => {
  return (
    <div className={`${theme.colors.background.white} border-b ${theme.colors.border.gray200} py-2 ${className}`}>
      {/* First row - Name and Job Number */}
      <div className="flex justify-between items-center">
        <Typography variant="heading" className={theme.colors.text.primary}>
          {name}
        </Typography>
        <Typography variant="body-right" className={theme.colors.text.gray600}>
          {jobNumber}
        </Typography>
      </div>

      {/* Second row - Address and Assign Button */}
      <div className="flex justify-between items-center">
        <div className="max-w-[183px]">
          <Typography variant="caption" className={theme.colors.text.gray600}>
            {address}
          </Typography>
          <Typography variant="caption" className={theme.colors.text.gray600}>
            {city}, {state} {zipCode}
          </Typography>
        </div>
        <Button
          variant="active"
          onClick={onAssign}
        >
          Assign
        </Button>
      </div>
    </div>
  );
};

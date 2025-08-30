'use client';

import React from 'react';
import { MobileCloseButton } from './MobileCloseButton';

interface MobileSidebarHeaderProps {
  title: string;
  onClose: () => void;
  className?: string;
}

export const MobileSidebarHeader: React.FC<MobileSidebarHeaderProps> = ({
  title,
  onClose,
  className = ''
}) => {
  return (
    <div className={`lg:hidden flex justify-between items-center p-4 border-b ${className}`}>
      <h2 className="text-lg font-semibold">{title}</h2>
      <MobileCloseButton onClick={onClose} />
    </div>
  );
};

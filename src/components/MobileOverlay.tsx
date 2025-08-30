'use client';

import React from 'react';

interface MobileOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

export const MobileOverlay: React.FC<MobileOverlayProps> = ({
  isOpen,
  onClose,
  className = ''
}) => {
  return (
    <div
      className={`mobile-overlay lg:hidden ${isOpen ? 'open' : ''} ${className}`}
      onClick={onClose}
    />
  );
};

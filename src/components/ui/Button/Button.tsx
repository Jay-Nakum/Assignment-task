'use client';

import React from 'react';
import { Typography } from '../Typography/Typography';
import { theme } from '../../../config/theme';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'active' | 'normal' | 'icon';
  onClick?: () => void;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'normal',
  onClick,
  className = ''
}) => {
  const baseClasses = variant === 'icon' ? 'transition-colors' : 'transition-colors px-3 py-1';

  const variantClasses = {
    active: `bg-[${theme.colors.raw.buttonActive}] rounded-[7px]`,
    normal: `${theme.colors.background.transparent} rounded-none hover:${theme.colors.text.black}`,
    icon: 'flex items-center justify-center h-full px-1 hover:bg-gray-50'
  };

  const textColor = variant === 'active' ? theme.colors.text.black : `text-[${theme.colors.raw.buttonText}]`;

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {variant === 'icon' ? (
        children
      ) : (
        <Typography variant="caption" className={textColor}>
          {children}
        </Typography>
      )}
    </button>
  );
};

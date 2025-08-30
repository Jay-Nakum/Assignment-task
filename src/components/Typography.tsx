import React from 'react';

type TypographyVariant = 'heading' | 'body-right' | 'caption' | 'small' | 'semibold' | 'tiny';

interface TypographyProps {
  children: React.ReactNode;
  variant: TypographyVariant;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

export const Typography: React.FC<TypographyProps> = ({
  children,
  variant,
  className = '',
  as: Component = 'span'
}) => {
  const getVariantClasses = (variant: TypographyVariant) => {
    switch (variant) {
      case 'heading':
        // Variant 1: Medium weight, 14px
        return 'font-medium text-sm leading-[13.32px] tracking-tight';

      case 'body-right':
        // Variant 2: Regular weight, 13px, right aligned
        return 'font-normal text-[13px] leading-4 tracking-tight text-right';

      case 'caption':
        // Variant 3: Regular weight, 12px
        return 'font-normal text-xs leading-4 tracking-tight';

      case 'small':
        // Variant 4: Same as variant 3
        return 'font-normal text-xs leading-4 tracking-tight';

      case 'semibold':
        // Variant 5: Semibold weight, 16px
        return 'font-semibold text-base leading-5 tracking-normal';

      case 'tiny':
        // Variant 6: Medium weight, 9px
        return 'font-medium text-[9px] leading-[9.44px] tracking-normal';

      default:
        return '';
    }
  };

  const Element = Component as React.ElementType;
  const variantClasses = getVariantClasses(variant);

  return (
    <Element
      className={`${variantClasses} ${className}`}
    >
      {children}
    </Element>
  );
};

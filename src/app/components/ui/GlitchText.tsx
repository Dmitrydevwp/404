import React from 'react';
import { cn } from '@/lib/utils'; // I'll need to check if lib/utils exists or create it for clsx

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: React.ElementType;
}

export const GlitchText = ({ text, className, as: Component = 'span' }: GlitchTextProps) => {
  return (
    <Component 
      className={`glitch-effect relative inline-block ${className || ''}`} 
      data-text={text}
    >
      {text}
    </Component>
  );
};

import React from 'react';

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'outline' | 'ghost' | 'dark';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#0B1F3A] text-white hover:bg-[#122D52] border border-transparent shadow-xs',
  accent:
    'bg-[#B45309] text-white hover:bg-[#92400E] border border-transparent shadow-xs',
  secondary:
    'bg-slate-100 text-slate-900 hover:bg-slate-200 border border-slate-200',
  outline:
    'bg-white text-slate-800 hover:bg-slate-50 border border-slate-300',
  ghost:
    'bg-transparent text-slate-700 hover:bg-slate-100 border border-transparent',
  dark:
    'bg-white/10 text-white hover:bg-white/20 border border-white/20',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-lg',
  md: 'min-h-[42px] px-5 py-2.5 text-sm font-medium rounded-lg',
  lg: 'min-h-[48px] px-6 py-3 text-sm font-semibold rounded-lg',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  children,
  ...rest
}) => {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

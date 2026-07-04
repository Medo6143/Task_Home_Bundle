import React from 'react';

type Variant = 'primary' | 'outline' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'bg-wyze-purple text-white hover:opacity-90 active:scale-[0.98] transition-all duration-150',
  outline:
    'border border-wyze-purple text-wyze-purple bg-transparent hover:bg-wyze-purple hover:text-white transition-all duration-150',
  ghost:
    'text-wyze-purple underline bg-transparent hover:opacity-70 transition-opacity duration-150',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  className = '',
  children,
  ...rest
}) => (
  <button
    className={`inline-flex items-center justify-center font-semibold rounded-lg cursor-pointer ${VARIANT_CLASSES[variant]} ${className}`}
    {...rest}
  >
    {children}
  </button>
);

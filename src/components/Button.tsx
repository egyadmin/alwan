import React, { ButtonHTMLAttributes } from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  icon?: React.ReactNode;
  children: React.ReactNode;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  icon,
  children,
  fullWidth = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseClasses = "flex items-center justify-center gap-2 py-2 px-4 rounded-xl transition-all duration-300 font-medium";
  
  const variantClasses = {
    primary: "bg-primary-500 text-white hover:bg-primary-600 hover:shadow-md hover:-translate-y-1",
    secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm hover:-translate-y-1"
  };
  
  const widthClass = fullWidth ? "w-full" : "";
  const disabledClass = disabled ? "opacity-50 cursor-not-allowed hover:transform-none" : "";
  
  return (
    <motion.button
      className={`${baseClasses} ${variantClasses[variant]} ${widthClass} ${disabledClass} ${className}`}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      disabled={disabled}
      {...props}
    >
      {icon}
      {children}
    </motion.button>
  );
};

export default Button;

import React from 'react';

// Re-exporting as "Glass" names for backward compatibility during refactor, 
// but styling is now "Clean/Minimal"

interface CardProps {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const GlassCard: React.FC<CardProps> = ({ children, className = '', onClick }) => (
  <div 
    onClick={onClick}
    className={`bg-white border border-gray-200 shadow-[0_1px_3px_0_rgba(0,0,0,0.05)] rounded-md p-6 ${className}`}
  >
    {children}
  </div>
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  className?: string;
}

export const GlassButton: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed border";
  
  const variants = {
    primary: "bg-gray-900 text-white border-transparent hover:bg-black shadow-sm",
    secondary: "bg-white text-gray-700 border-gray-200 hover:bg-gray-50 hover:border-gray-300 shadow-sm",
    ghost: "bg-transparent text-gray-600 border-transparent hover:bg-gray-100",
    danger: "bg-white text-red-600 border-gray-200 hover:bg-red-50 hover:border-red-200"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const GlassInput = ({ className = '', ...props }: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className={`w-full bg-white border border-gray-200 rounded-md px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900 transition-all shadow-sm ${className}`}
    {...props}
  />
);

interface BadgeProps {
  children?: React.ReactNode;
  color?: 'blue' | 'green' | 'amber' | 'red' | 'slate' | 'purple';
}

export const Badge: React.FC<BadgeProps> = ({ children, color = 'blue' }) => {
  // Pastel/Muted backgrounds with crisp text
  const colors = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    green: "bg-green-50 text-green-700 border-green-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    red: "bg-red-50 text-red-700 border-red-100",
    slate: "bg-gray-100 text-gray-700 border-gray-200",
    purple: "bg-purple-50 text-purple-700 border-purple-100",
  };

  return (
    <span className={`px-2 py-0.5 rounded-md text-xs font-medium border ${colors[color]}`}>
      {children}
    </span>
  );
};

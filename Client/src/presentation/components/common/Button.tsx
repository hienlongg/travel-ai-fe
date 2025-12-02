import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    variant?: 'primary' | 'outline';
    className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = "", ...props }) => {
    const baseStyles = "w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl transition-colors font-medium";

    const variants = {
        primary: "bg-black text-white font-semibold rounded-full hover:bg-gray-800",
        outline: "border border-gray-300 text-gray-700 hover:bg-gray-50"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;

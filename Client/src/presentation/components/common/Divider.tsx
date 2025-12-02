import React from 'react';

const Divider = ({ text = "or" }: { text?: string }) => {
    return (
        <div className="relative my-6 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
            </div>
            <span className="relative bg-white px-4 text-sm text-gray-500">{text}</span>
        </div>
    );
};

export default Divider;

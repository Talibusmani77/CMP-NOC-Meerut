import React from 'react';
import { Loader2 } from 'lucide-react';

/**
 * Simplified Loader Component
 * @param {boolean} fullPage - If true, displays as a fixed overlay with backdrop.
 * @param {string} text - Optional loading text.
 */
const Loader = ({ fullPage = false, text = "Loading..." }) => {
    const loaderContent = (
        <div className="flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-10 h-10 animate-spin text-orange-600" />
            {text && (
                <p className="text-sm text-gray-500 font-medium animate-pulse">
                    {text}
                </p>
            )}
        </div>
    );

    if (fullPage) {
        return (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-50/50 backdrop-blur-sm">
                {loaderContent}
            </div>
        );
    }

    return (
        <div className="w-full h-full min-h-[400px] flex items-center justify-center">
            {loaderContent}
        </div>
    );
};

export default Loader;

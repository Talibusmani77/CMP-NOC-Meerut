import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function StatCard({ title, value, unit, trend, trendValue, target, icon: Icon }) {
    const isPositive = trend === 'up';

    return (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
                <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                        {title}
                    </p>
                    <div className="flex items-baseline gap-1">
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                            {value}
                        </h3>
                        {unit && (
                            <span className="text-sm text-gray-400 font-semibold">
                                {unit}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-between pt-1">
                <div
                    className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg border ${
                        isPositive
                            ? 'bg-green-50 text-green-700 border-green-200'
                            : 'bg-red-50 text-red-700 border-red-200'
                    }`}
                >
                    {isPositive ? (
                        <TrendingUp className="w-3.5 h-3.5 stroke-[2.5px]" />
                    ) : (
                        <TrendingDown className="w-3.5 h-3.5 stroke-[2.5px]" />
                    )}
                    <span className="uppercase tracking-wide">
                        {trendValue}% {isPositive ? 'up' : 'down'}
                    </span>
                </div>

                {target && (
                    <span className="text-xs text-gray-500 font-medium">
                        Target: {target}
                    </span>
                )}
            </div>
        </div>
    );
}

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function ZoneChart() {
    const data = [
        { zone: 'Zone 1', approved: 145, pending: 32 },
        { zone: 'Zone 2', approved: 132, pending: 28 },
        { zone: 'Zone 3', approved: 128, pending: 25 },
        { zone: 'Zone 4', approved: 125, pending: 30 },
    ];

    return (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
            <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900">
                    Zone-wise Applications Overview
                </h3>
                <p className="text-sm text-gray-600 font-medium mt-1">
                    Approved vs pending NOC applications by zone
                </p>
            </div>

            <div className="w-full relative" style={{ minWidth: 0 }}>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                        data={data}
                        margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#e5e7eb"
                            vertical={false}
                        />
                        <XAxis
                            dataKey="zone"
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: '#6b7280',
                                fontSize: 12,
                                fontWeight: 600,
                            }}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: '#6b7280',
                                fontSize: 12,
                                fontWeight: 500,
                            }}
                            domain={[0, 160]}
                            ticks={[0, 40, 80, 120, 160]}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'white',
                                border: '1px solid #e5e7eb',
                                borderRadius: '12px',
                                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                                fontSize: '12px',
                                fontWeight: 500,
                            }}
                            cursor={{ fill: 'rgba(249, 115, 22, 0.06)' }}
                        />
                        <Legend
                            wrapperStyle={{ paddingTop: '16px' }}
                            iconType="square"
                            formatter={(value) => (
                                <span
                                    style={{
                                        color: '#6b7280',
                                        fontSize: '12px',
                                        fontWeight: 600,
                                        textTransform: 'capitalize',
                                    }}
                                >
                                    {value}
                                </span>
                            )}
                        />
                        <Bar
                            dataKey="approved"
                            fill="#10b981"
                            radius={[6, 6, 0, 0]}
                            barSize={48}
                        />
                        <Bar
                            dataKey="pending"
                            fill="#f59e0b"
                            radius={[6, 6, 0, 0]}
                            barSize={48}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

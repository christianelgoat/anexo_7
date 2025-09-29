import React from 'react';
import { BudgetItem } from '../types';

interface BudgetDetailsProps {
    item: BudgetItem;
    total: number;
}

const BudgetDetails: React.FC<BudgetDetailsProps> = ({ item, total }) => {
    const percentage = (item.value / total) * 100;

    return (
        <div className="p-6 rounded-xl border border-gray-100 shadow-sm transition-all duration-300 animate-fade-in">
            <div className="flex items-center gap-4">
                <div className="p-3 rounded-full" style={{ backgroundColor: `${item.color}20`, color: item.color }}>
                   {item.icon}
                </div>
                <div>
                    <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                    <p className="text-xl font-semibold" style={{ color: item.color }}>
                        S/ {item.value.toFixed(2)}{' '}
                        <span className="text-sm font-normal text-gray-500">({percentage.toFixed(1)}%)</span>
                    </p>
                </div>
            </div>
            <p className="text-gray-600 mt-4 text-sm leading-relaxed">
                {item.description}
            </p>
            <div className="mt-6">
                <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                        className="h-2 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${percentage}%`, backgroundColor: item.color }}
                    ></div>
                </div>
            </div>
             <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default BudgetDetails;

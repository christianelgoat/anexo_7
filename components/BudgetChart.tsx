import React from 'react';
import { PieChart, Pie, Cell, Legend, ResponsiveContainer, Tooltip } from 'recharts';
import { BudgetItem } from '../types';

interface BudgetChartProps {
  data: BudgetItem[];
  total: number;
  activeIndex: number;
  onPieEnter: (entry: any, index: number) => void;
}

const CustomTooltip: React.FC<any> = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { name, value, percent } = payload[0].payload;
    return (
      <div className="bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-md border border-gray-200">
        <p className="font-bold text-gray-800">{name}</p>
        <p className="text-gray-600">Monto: S/ {value.toFixed(2)}</p>
        <p className="text-gray-600">Porcentaje: {(percent * 100).toFixed(1)}%</p>
      </div>
    );
  }
  return null;
};

const renderLegend = (props: any) => {
    const { payload } = props;
    return (
      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4">
        {
          payload.map((entry: any, index: number) => (
            <li key={`item-${index}`} className="flex items-center text-sm text-gray-600">
              <span className="w-3 h-3 rounded-sm mr-2" style={{ backgroundColor: entry.color }}></span>
              {entry.value}
            </li>
          ))
        }
      </ul>
    );
}


const BudgetChart: React.FC<BudgetChartProps> = ({ data, total, activeIndex, onPieEnter }) => {
  return (
    <div className="relative w-full h-80 md:h-96">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            activeIndex={activeIndex}
            data={data}
            cx="50%"
            cy="50%"
            innerRadius="60%"
            outerRadius="85%"
            fill="#8884d8"
            paddingAngle={5}
            dataKey="value"
            onMouseEnter={onPieEnter}
            cornerRadius={8}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} className="outline-none focus:outline-none" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={renderLegend} />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
        <span className="text-sm text-gray-500">TOTAL</span>
        <h2 className="text-3xl font-bold text-gray-800">S/ {total.toFixed(2)}</h2>
      </div>
    </div>
  );
};

export default BudgetChart;

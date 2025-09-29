import React, { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { BudgetItem } from './types';
import { BUDGET_DATA, TOTAL_BUDGET } from './constants';
import BudgetChart from './components/BudgetChart';
import BudgetDetails from './components/BudgetDetails';


const App: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };

  const activeItem = BUDGET_DATA[activeIndex];

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans">
      <main className="w-full max-w-5xl">
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">Desglose de Presupuesto del Proyecto</h1>
          <p className="text-gray-500 mt-2">Una visualización interactiva de la distribución de costos.</p>
        </header>

        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <BudgetChart 
                data={BUDGET_DATA}
                total={TOTAL_BUDGET}
                activeIndex={activeIndex}
                onPieEnter={handlePieEnter} 
            />
            <BudgetDetails item={activeItem} total={TOTAL_BUDGET} />
          </div>
        </div>
        
        <footer className="text-center mt-6 text-sm text-gray-400">
            
        </footer>
      </main>
    </div>
  );
};

export default App;

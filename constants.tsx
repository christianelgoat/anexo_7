import React from 'react';
import { BudgetItem } from './types';

const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const ShieldCheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944A12.02 12.02 0 0012 22a12.02 12.02 0 009-1.056c.343-.344.65-.724.938-1.124A11.955 11.955 0 0112 2.944z" />
    </svg>
);

const BookOpenIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v11.494m0 0a2.25 2.25 0 01-2.25 2.25H6.75a2.25 2.25 0 01-2.25-2.25V6.253m5.25 11.494a2.25 2.25 0 002.25 2.25h4.5a2.25 2.25 0 002.25-2.25V6.253m-5.25 11.494V6.253" />
    </svg>
);

export const BUDGET_DATA: BudgetItem[] = [
  {
    name: 'Incentivos y Logística para Pruebas',
    value: 160,
    color: '#38bdf8', // sky-400
    description: 'Costos asociados a la captación de usuarios, incentivos por participación y logística necesaria para realizar las pruebas piloto de validación.',
    icon: <UsersIcon />,
  },
  {
    name: 'Fondo de Contingencia (Dominio/Imprevistos)',
    value: 200,
    color: '#facc15', // yellow-400
    description: 'Reserva para cubrir gastos imprevistos que puedan surgir, así como costos fijos como dominio y hosting básico.',
    icon: <ShieldCheckIcon />,
  },
  {
    name: 'Material de Capacitación',
    value: 40,
    color: '#34d399', // emerald-400
    description: 'Creación y diseño de materiales, guías y recursos para capacitar a los primeros usuarios durante la fase de pruebas.',
    icon: <BookOpenIcon />,
  },
];

export const TOTAL_BUDGET = BUDGET_DATA.reduce((acc, item) => acc + item.value, 0);

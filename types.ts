import { ReactNode } from 'react';

export interface BudgetItem {
  name: string;
  value: number;
  color: string;
  description: string;
  icon: ReactNode;
}

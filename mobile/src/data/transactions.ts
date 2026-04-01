export type TransactionType = 'income' | 'expense';

export type Transaction = {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: string;
  type: TransactionType;
};

export const transactions: Transaction[] = [
  {
    id: '1',
    description: 'Salário',
    amount: 5200,
    date: '2026-03-30',
    category: 'Renda',
    type: 'income',
  },
  {
    id: '2',
    description: 'Mercado',
    amount: 320,
    date: '2026-03-29',
    category: 'Alimentação',
    type: 'expense',
  },
  {
    id: '3',
    description: 'Freelance',
    amount: 980,
    date: '2026-03-28',
    category: 'Renda extra',
    type: 'income',
  },
  {
    id: '4',
    description: 'Transporte',
    amount: 120,
    date: '2026-03-27',
    category: 'Mobilidade',
    type: 'expense',
  },
];

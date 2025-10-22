'use client';

import { MarketIndex } from '@/types/stock';

interface IndexCardProps {
  index: MarketIndex;
  isSelected: boolean;
  onClick: () => void;
}

export function IndexCard({ index, isSelected, onClick }: IndexCardProps) {
  const isPositive = index.changePercent >= 0;

  return (
    <div
      onClick={onClick}
      className={`p-4 rounded-xl cursor-pointer transition-all ${
        isSelected
          ? 'bg-gradient-to-br from-blue-600 to-blue-800 shadow-xl'
          : 'bg-slate-800 hover:bg-slate-700'
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="text-lg font-bold text-white">{index.name}</h3>
          <p className="text-sm text-slate-400">{index.symbol}</p>
        </div>
        <div
          className={`px-2 py-1 rounded text-xs font-semibold ${
            isPositive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
          }`}
        >
          {isPositive ? '▲' : '▼'} {Math.abs(index.changePercent).toFixed(2)}%
        </div>
      </div>

      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold text-white">
          {index.value.toLocaleString()}
        </span>
        <span
          className={`text-sm font-semibold ${
            isPositive ? 'text-green-400' : 'text-red-400'
          }`}
        >
          {isPositive ? '+' : ''}
          {index.change.toFixed(2)}
        </span>
      </div>

      <div className="mt-3 text-xs text-slate-400">
        {index.stocks.length} stocks tracked
      </div>
    </div>
  );
}

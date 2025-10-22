'use client';

import { Stock } from '@/types/stock';

interface StockInfoPanelProps {
  stock: Stock | null;
  onClose: () => void;
}

export function StockInfoPanel({ stock, onClose }: StockInfoPanelProps) {
  if (!stock) return null;

  const isPositive = stock.changePercent >= 0;

  return (
    <div className="absolute top-4 right-4 w-80 bg-slate-800/95 backdrop-blur-lg rounded-xl shadow-2xl p-6 border border-slate-700">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-white">{stock.name}</h3>
          <p className="text-sm text-slate-400">{stock.symbol}</p>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white transition-colors"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-sm text-slate-400 mb-1">Price</p>
          <p className="text-3xl font-bold text-white">
            ${stock.price.toLocaleString()}
          </p>
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <p className="text-sm text-slate-400 mb-1">Change</p>
            <p
              className={`text-lg font-semibold ${
                isPositive ? 'text-green-400' : 'text-red-400'
              }`}
            >
              {isPositive ? '+' : ''}${stock.change.toFixed(2)}
            </p>
          </div>
          <div className="flex-1">
            <p className="text-sm text-slate-400 mb-1">Change %</p>
            <p
              className={`text-lg font-semibold ${
                isPositive ? 'text-green-400' : 'text-red-400'
              }`}
            >
              {isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%
            </p>
          </div>
        </div>

        <div>
          <p className="text-sm text-slate-400 mb-1">Volume</p>
          <p className="text-lg font-semibold text-white">
            {(stock.volume / 1000000).toFixed(2)}M
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-400 mb-1">Market Cap</p>
          <p className="text-lg font-semibold text-white">
            ${(stock.marketCap / 1000000000).toFixed(2)}B
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-400 mb-1">Sector</p>
          <p className="text-lg font-semibold text-white">{stock.sector}</p>
        </div>
      </div>
    </div>
  );
}

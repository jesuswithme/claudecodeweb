'use client';

import { Market } from '@/types/stock';

interface MarketSelectorProps {
  markets: Market[];
  selectedMarket: Market;
  onSelectMarket: (market: Market) => void;
}

export function MarketSelector({
  markets,
  selectedMarket,
  onSelectMarket,
}: MarketSelectorProps) {
  return (
    <div className="flex gap-2 mb-4">
      {markets.map((market) => (
        <button
          key={market.country}
          onClick={() => onSelectMarket(market)}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            selectedMarket.country === market.country
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          {market.country}
        </button>
      ))}
    </div>
  );
}

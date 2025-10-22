'use client';

import { useState, useMemo } from 'react';
import { Market, MarketIndex, Stock } from '@/types/stock';
import { StockWaveScene } from '@/components/3d/StockWaveScene';
import { MarketSelector } from './MarketSelector';
import { IndexCard } from './IndexCard';
import { StockInfoPanel } from './StockInfoPanel';
import { generateWaveDataFromStocks } from '@/lib/waveGenerator';

interface DashboardProps {
  markets: Market[];
}

export function Dashboard({ markets }: DashboardProps) {
  const [selectedMarket, setSelectedMarket] = useState<Market>(markets[0]);
  const [selectedIndex, setSelectedIndex] = useState<MarketIndex>(
    markets[0].indices[0]
  );
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);

  const waveDataArray = useMemo(() => {
    return generateWaveDataFromStocks(selectedIndex.stocks, 0, 0, 10);
  }, [selectedIndex]);

  const handleMarketChange = (market: Market) => {
    setSelectedMarket(market);
    setSelectedIndex(market.indices[0]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="bg-slate-900/50 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Stock Wave Visualization
              </h1>
              <p className="text-slate-400 mt-1">
                3D Nebula-style market data visualization
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-400">Last updated</p>
              <p className="text-white font-semibold">
                {new Date().toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Market Selector */}
        <MarketSelector
          markets={markets}
          selectedMarket={selectedMarket}
          onSelectMarket={handleMarketChange}
        />

        {/* Indices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {selectedMarket.indices.map((index) => (
            <IndexCard
              key={index.symbol}
              index={index}
              isSelected={selectedIndex.symbol === index.symbol}
              onClick={() => setSelectedIndex(index)}
            />
          ))}
        </div>

        {/* 3D Visualization */}
        <div className="relative">
          <div className="bg-slate-900/50 rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
            <div className="h-[600px] relative">
              <StockWaveScene
                waveDataArray={waveDataArray}
                onStockClick={setSelectedStock}
              />

              {/* Info Panel */}
              <StockInfoPanel
                stock={selectedStock}
                onClose={() => setSelectedStock(null)}
              />

              {/* Legend */}
              <div className="absolute bottom-4 left-4 bg-slate-800/90 backdrop-blur-md rounded-lg p-4 border border-slate-700">
                <h4 className="text-sm font-semibold text-white mb-2">Legend</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span className="text-slate-300">Price Increase</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-500 rounded"></div>
                    <span className="text-slate-300">Price Decrease</span>
                  </div>
                  <div className="mt-3 text-slate-400">
                    Wave height = % change
                    <br />
                    Wave frequency = volume
                  </div>
                </div>
              </div>

              {/* Controls Info */}
              <div className="absolute bottom-4 right-4 bg-slate-800/90 backdrop-blur-md rounded-lg p-4 border border-slate-700">
                <h4 className="text-sm font-semibold text-white mb-2">Controls</h4>
                <div className="space-y-1 text-xs text-slate-300">
                  <p>🖱️ Left Click + Drag: Rotate</p>
                  <p>🖱️ Right Click + Drag: Pan</p>
                  <p>🖱️ Scroll: Zoom</p>
                  <p>🖱️ Click Wave: View Details</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stock List */}
        <div className="mt-6 bg-slate-900/50 rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
          <div className="p-6">
            <h3 className="text-xl font-bold text-white mb-4">
              {selectedIndex.name} Stocks
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
              {selectedIndex.stocks.map((stock) => {
                const isPositive = stock.changePercent >= 0;
                return (
                  <div
                    key={stock.symbol}
                    onClick={() => setSelectedStock(stock)}
                    className="bg-slate-800 hover:bg-slate-700 rounded-lg p-3 cursor-pointer transition-all"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-sm font-bold text-white">
                          {stock.symbol}
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                          {stock.name}
                        </p>
                      </div>
                      <div
                        className={`text-xs font-semibold ${
                          isPositive ? 'text-green-400' : 'text-red-400'
                        }`}
                      >
                        {isPositive ? '+' : ''}
                        {stock.changePercent.toFixed(2)}%
                      </div>
                    </div>
                    <p className="text-lg font-bold text-white">
                      ${stock.price.toLocaleString()}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

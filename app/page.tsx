'use client';

import dynamic from 'next/dynamic';
import { allMarkets } from '@/lib/mockStockData';

const Dashboard = dynamic(
  () => import('@/components/dashboard/Dashboard').then((mod) => mod.Dashboard),
  { ssr: false }
);

export default function Home() {
  return <Dashboard markets={allMarkets} />;
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LucideIcon } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

export interface StatCardProps {
  title: string;
  value: string | number;
  trend?: number;
  trendLabel?: string;
  icon: LucideIcon;
  color?: string;
  chartData?: any[];
}

export interface Transaction {
  id: string;
  customer: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  time: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  description: string;
  stock: number;
  threshold: number;
  category: string;
  price: number;
  sku: string;
  supplier: {
    name: string;
    contact: string;
    leadTime: string;
  };
  salesHistory: { date: string; units: number }[];
  image: string;
}

export interface AutomationTask {
  id: string;
  name: string;
  status: 'active' | 'failed' | 'paused';
  lastRun: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  BarChart3, 
  Settings, 
  Zap, 
  Truck, 
  Boxes 
} from 'lucide-react';
import { NavItem, InventoryItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'pos', label: 'POS / Sales', icon: ShoppingCart },
  { id: 'inventory', label: 'Inventory', icon: Boxes },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'crm', label: 'CRM / Customers', icon: Users },
  { id: 'automations', label: 'Automations', icon: Zap },
  { id: 'suppliers', label: 'Suppliers', icon: Truck },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const MOCK_SALES_DATA = [
  { day: 'Mon', sales: 4200, revenue: 8400 },
  { day: 'Tue', sales: 3800, revenue: 7600 },
  { day: 'Wed', sales: 5100, revenue: 10200 },
  { day: 'Thu', sales: 4800, revenue: 9600 },
  { day: 'Fri', sales: 6200, revenue: 12400 },
  { day: 'Sat', sales: 7500, revenue: 15000 },
  { day: 'Sun', sales: 5800, revenue: 11600 },
];

export const MOCK_CATEGORY_DATA = [
  { name: 'Electronics', value: 400 },
  { name: 'Apparel', value: 300 },
  { name: 'Groceries', value: 300 },
  { name: 'Home Goods', value: 200 },
];

export const MOCK_DETAILED_PRODUCT: InventoryItem = {
  id: 'PRD-001',
  name: 'Artisanal Roast Coffee 500g',
  description: 'Premium organic arabica beans sourced from highland plantations. Medium-dark roast with notes of chocolate and toasted hazelnut. Perfect for espresso and drip brewing.',
  stock: 4,
  threshold: 20,
  category: 'Beverages',
  price: 24.99,
  sku: 'COF-HB-500',
  image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=400',
  supplier: {
    name: 'Peak Beans Co.',
    contact: 'orders@peakbeans.com',
    leadTime: '3-5 business days'
  },
  salesHistory: [
    { date: 'May 1', units: 12 },
    { date: 'May 2', units: 8 },
    { date: 'May 3', units: 15 },
    { date: 'May 4', units: 22 },
    { date: 'May 5', units: 18 },
    { date: 'May 6', units: 10 },
    { date: 'May 7', units: 5 },
  ]
};

export const MOCK_PRODUCTS: InventoryItem[] = [
  { ...MOCK_DETAILED_PRODUCT },
  { 
    id: 'PRD-002', 
    name: 'Organic Milk 1L', 
    description: 'Fresh organic milk from local grass-fed cows. Processed with ultra-high temperature (UHT) for longer shelf life without preservatives.',
    stock: 12, 
    threshold: 15, 
    category: 'Dairy', 
    price: 3.50,
    sku: 'DAI-MILK-1L',
    image: 'https://images.unsplash.com/photo-1550583724-12319989916d?auto=format&fit=crop&q=80&w=400',
    supplier: { name: 'Green Valley Dairy', contact: 'sales@greenvalley.com', leadTime: '1-2 days' },
    salesHistory: [{ date: 'May 7', units: 45 }]
  },
  { 
    id: 'PRD-003', 
    name: 'Eco Glass Cleaner', 
    description: 'Biodegradable glass cleaner with natural citrus scent. Non-toxic and safe for homes with pets or children.',
    stock: 0, 
    threshold: 10, 
    category: 'Home', 
    price: 12.00,
    sku: 'HOME-GLASS-ECO',
    image: 'https://images.unsplash.com/photo-1584622781564-1d9876a13d00?auto=format&fit=crop&q=80&w=400',
    supplier: { name: 'GreenClean Ltd.', contact: 'support@greenclean.com', leadTime: '7 days' },
    salesHistory: [{ date: 'May 7', units: 5 }]
  },
  { 
    id: 'PRD-004', 
    name: 'Whole Grain Bread', 
    description: 'Freshly baked daily using five different whole grains. High fiber and no added sugars.',
    stock: 45, 
    threshold: 10, 
    category: 'Bakery', 
    price: 4.20,
    sku: 'BAK-WGB-500',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400',
    supplier: { name: 'Dough & Co.', contact: 'orders@doughco.com', leadTime: 'Daily' },
    salesHistory: [{ date: 'May 7', units: 32 }]
  }
];

export const MOCK_LOW_STOCK = MOCK_PRODUCTS.filter(p => p.stock <= p.threshold);

export const MOCK_TRANSACTIONS = [
  { id: 'TRX-9482', customer: 'Alice Johnson', amount: 45.90, status: 'completed', time: '2 mins ago' },
  { id: 'TRX-9481', customer: 'Mark Smith', amount: 128.50, status: 'completed', time: '15 mins ago' },
  { id: 'TRX-9480', customer: 'Sarah Connor', amount: 12.00, status: 'pending', time: '22 mins ago' },
  { id: 'TRX-9479', customer: 'Guest User', amount: 84.20, status: 'completed', time: '45 mins ago' },
];

export const MOCK_AUTOMATIONS = [
  { id: '1', name: 'Auto-Reorder Coffee', status: 'active', lastRun: 'Today, 08:00 AM' },
  { id: '2', name: 'Customer Welcome Email', status: 'active', lastRun: '2 hours ago' },
  { id: '3', name: 'Monthly Tax Sync', status: 'failed', lastRun: 'Yesterday' },
];

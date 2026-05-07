/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Bell, 
  Search, 
  User, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight,
  Plus,
  RefreshCw,
  Smartphone,
  Cloud,
  CheckCircle2,
  AlertCircle,
  BrainCircuit,
  MessageSquare,
  X,
  ShoppingCart,
  BarChart3,
  Users,
  Package,
  Zap,
  Boxes,
  Info,
  DollarSign,
  History,
  Truck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
  LineChart,
  Line
} from 'recharts';
import { cn } from './lib/utils';
import { NAV_ITEMS, MOCK_SALES_DATA, MOCK_CATEGORY_DATA, MOCK_LOW_STOCK, MOCK_TRANSACTIONS, MOCK_AUTOMATIONS, MOCK_DETAILED_PRODUCT, MOCK_PRODUCTS } from './constants';
import { StatCardProps, Message, InventoryItem } from './types';
import { chatWithAI } from './services/aiService';

// --- Components ---

const ProductDetailModal = ({ isOpen, onClose, product }: { isOpen: boolean, onClose: () => void, product: InventoryItem }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      >
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl" onClick={onClose} />
        
        <motion.div 
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative glass w-full max-w-5xl max-h-[90vh] rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl border-white/10"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 z-10 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white transition-colors border border-white/10"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Left Side: Media & Core Info */}
          <div className="md:w-2/5 p-8 flex flex-col border-r border-white/5 bg-white/[0.02]">
            <div className="aspect-square rounded-[2rem] overflow-hidden mb-8 shadow-2xl relative group">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg border border-white/10">
                {product.category}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2 leading-tight">{product.name}</h2>
                <p className="text-slate-400 text-sm leading-relaxed">{product.description}</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl">
                  <p className="text-[10px] text-slate-500 font-black uppercase mb-0.5 tracking-tighter">Price</p>
                  <p className="text-xl font-bold text-blue-400">${product.price}</p>
                </div>
                <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl">
                  <p className="text-[10px] text-slate-500 font-black uppercase mb-0.5 tracking-tighter">SKU</p>
                  <p className="text-sm font-mono font-bold text-slate-300">{product.sku}</p>
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-blue-500/10 border border-blue-500/20">
                <div className="flex items-center gap-3 mb-3">
                  <BrainCircuit className="w-5 h-5 text-blue-400" />
                  <h4 className="text-sm font-bold text-white">AI Inventory Forecast</h4>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed italic">
                  "High velocity detected in current region. Demand for artisanal coffee typically rises by 25% during rain forecasts. Current stock will last <span className="text-blue-400 font-bold">14 hours</span>. Automated restock triggered."
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Metrics & History */}
          <div className="flex-1 p-8 overflow-y-auto custom-scrollbar bg-white/[0.01]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2.5 bg-orange-500/10 text-orange-400 rounded-xl">
                    <Boxes className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase text-red-400 bg-red-400/10 px-2 py-1 rounded-lg">Critical</span>
                </div>
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Stock Level</p>
                <div className="flex items-baseline gap-2">
                  <h4 className="text-3xl font-bold text-white">{product.stock} <span className="text-sm font-medium text-slate-500">units</span></h4>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full mt-4">
                  <div 
                    className="bg-orange-500 h-full rounded-full shadow-[0_0_8px_rgba(249,115,22,0.5)]" 
                    style={{ width: `${(product.stock / product.threshold) * 100}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-2">Threshold: {product.threshold} units</p>
              </div>

              <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                <div className="p-2.5 bg-green-500/10 text-green-400 rounded-xl w-fit mb-4">
                  <Truck className="w-6 h-6" />
                </div>
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Supplier Details</p>
                <h4 className="text-xl font-bold text-white mb-1">{product.supplier.name}</h4>
                <p className="text-xs text-slate-400">{product.supplier.contact}</p>
                <div className="mt-4 flex items-center gap-2 text-xs font-bold text-emerald-400">
                  <Clock className="w-3.5 h-3.5" />
                  Lead time: {product.supplier.leadTime}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <History className="w-5 h-5 text-slate-400" />
                    <h3 className="text-lg font-bold text-white">Sales History</h3>
                  </div>
                  <div className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Last 7 Days</div>
                </div>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={product.salesHistory}>
                      <defs>
                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10}} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}
                      />
                      <Area type="monotone" dataKey="units" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white mb-4">Stock Movement Logs</h3>
                <div className="space-y-3">
                  {[
                    { action: "Stock In", source: "Shipment #9401", qty: "+50", date: "Today, 10:42 AM", color: "text-green-400" },
                    { action: "Sale", source: "POS Terminal A", qty: "-2", date: "Today, 11:15 AM", color: "text-red-400" },
                    { action: "Inventory Adjustment", source: "Manager Override", qty: "-1", date: "Yesterday, 04:30 PM", color: "text-red-400" },
                  ].map((log, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl">
                      <div className="flex items-center gap-4">
                        <div className={cn("text-xs font-black uppercase tracking-tighter", log.color)}>{log.action}</div>
                        <div>
                          <p className="text-xs font-bold text-white">{log.source}</p>
                          <p className="text-[10px] text-slate-500">{log.date}</p>
                        </div>
                      </div>
                      <div className={cn("font-mono font-bold text-sm", log.color)}>{log.qty}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-600/20 transition-all border border-blue-500/50">
                Generate Purchase Order
              </button>
              <button className="px-6 bg-white/5 hover:bg-white/10 text-white rounded-2xl border border-white/10 transition-all">
                Edit Details
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const Sidebar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (id: string) => void }) => {
  return (
    <aside className="w-64 bg-slate-950/60 backdrop-blur-2xl text-white flex flex-col h-screen sticky top-0 border-r border-white/10">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">RN</div>
        <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">RetailNexus</h1>
      </div>
      
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
              activeTab === item.id 
                ? "glass bg-white/10 text-white border-white/20 shadow-xl" 
                : "text-slate-400 hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="bg-white/5 border border-white/5 backdrop-blur-md rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Smartphone className="w-4 h-4 text-green-400" />
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Mobile Sync</span>
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>2 Active Devices</span>
            <span className="text-green-400">100% Synced</span>
          </div>
          <div className="w-full bg-white/10 h-1 rounded-full mt-2 overflow-hidden">
            <div className="bg-green-400 h-full w-full shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
          </div>
        </div>
      </div>
    </aside>
  );
};

const TopNav = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-20 bg-slate-900/40 backdrop-blur-xl border-b border-white/10 px-8 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-2 w-96 group transition-all focus-within:bg-white/10 focus-within:ring-2 focus-within:ring-blue-500/20">
        <Search className="w-4 h-4 text-slate-400 mr-2" />
        <input 
          type="text" 
          placeholder="Search inventory, sales, or customers..." 
          className="bg-transparent border-none outline-none text-sm w-full text-slate-200 placeholder:text-slate-500"
        />
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2 text-slate-400 text-sm font-medium pr-6 border-r border-white/10">
          <Clock className="w-4 h-4" />
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          <span className="text-slate-600 mx-1">|</span>
          {time.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2.5 rounded-full text-slate-300 hover:bg-white/10 border border-transparent hover:border-white/10 relative transition-all">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-blue-500 rounded-full border-2 border-slate-900 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></span>
          </button>
          
          <div className="h-10 w-10 bg-slate-800 rounded-full overflow-hidden border-2 border-white/10 shadow-sm cursor-pointer hover:border-blue-400 transition-all">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4" 
              alt="User" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

const StatCard = ({ title, value, trend, icon: Icon, color = "blue" }: StatCardProps) => {
  const isPositive = trend && trend > 0;
  
  return (
    <motion.div 
      whileHover={{ y: -4, scale: 1.02 }}
      className="glass p-5 rounded-3xl shadow-2xl flex flex-col justify-between group h-full relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 blur-2xl rounded-full -mr-12 -mt-12 pointer-events-none"></div>
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className={cn(
          "p-3 rounded-2xl flex items-center justify-center transition-all shadow-lg",
          color === "blue" ? "bg-blue-500/20 text-blue-400 group-hover:bg-blue-500 group-hover:text-white" :
          color === "green" ? "bg-green-500/20 text-green-400 group-hover:bg-green-500 group-hover:text-white" :
          color === "orange" ? "bg-orange-500/20 text-orange-400 group-hover:bg-orange-600 group-hover:text-white" :
          "bg-slate-500/20 text-slate-400 group-hover:bg-slate-600 group-hover:text-white"
        )}>
          <Icon className="w-6 h-6" />
        </div>
        {trend !== undefined && (
          <div className={cn(
            "flex items-center gap-1 text-[10px] uppercase tracking-wider font-black px-2 py-1 rounded-lg backdrop-blur-md",
            isPositive ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
          )}>
            {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div className="relative z-10">
        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">{title}</p>
        <h3 className="text-xl font-bold text-white tracking-tight leading-none">{value}</h3>
      </div>
    </motion.div>
  );
};

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! I am your RetailNexus AI. How can I help you manage your store today?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const response = await chatWithAI(input, messages);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="glass bg-slate-900/80 backdrop-blur-3xl w-96 h-[500px] shadow-2xl rounded-3xl border border-white/10 flex flex-col mb-4 overflow-hidden"
          >
            <div className="bg-white/10 p-4 border-b border-white/10 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <BrainCircuit className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-sm font-bold">Nexus AI Assistant</h4>
                  <p className="text-[10px] text-blue-300">Online • Intelligent Help</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/10 p-1.5 rounded-full transition-colors"
                id="close-chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((m, i) => (
                <div key={i} className={cn("flex", m.role === 'user' ? "justify-end" : "justify-start")}>
                  <div className={cn(
                    "max-w-[80%] px-4 py-2.5 rounded-2xl text-sm",
                    m.role === 'user' 
                      ? "bg-blue-600 text-white rounded-tr-none shadow-lg shadow-blue-600/20" 
                      : "bg-white/10 text-slate-200 rounded-tl-none border border-white/10"
                  )}>
                    {m.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 p-3 rounded-2xl rounded-tl-none animate-pulse">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-slate-500 rounded-full" />
                      <div className="w-1.5 h-1.5 bg-slate-500 rounded-full" />
                      <div className="w-1.5 h-1.5 bg-slate-500 rounded-full" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-white/10 flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask Nexus AI something..."
                className="flex-1 bg-white/5 border border-white/10 outline-none text-sm px-4 py-2 rounded-xl focus:ring-2 focus:ring-blue-500/20 text-white placeholder:text-slate-500"
              />
              <button 
                onClick={handleSend}
                className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-600/20 flex items-center justify-center shrink-0"
                id="send-message"
              >
                <CheckCircle2 className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-blue-600 text-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-600/20 hover:scale-110 active:scale-95 transition-all relative border border-white/20"
        id="toggle-chat"
      >
        <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 hover:opacity-100 transition-opacity"></div>
        {isOpen ? <MessageSquare className="w-6 h-6" /> : <BrainCircuit className="w-7 h-7" />}
      </button>
    </div>
  );
};

const ProductsView = ({ onProductClick }: { onProductClick: (p: InventoryItem) => void }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Product Catalog</h2>
          <p className="text-slate-400">Manage your entire inventory and supplier relationships.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
            <input 
              type="text" 
              placeholder="Search SKU or Name..." 
              className="bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-6 outline-none focus:ring-2 focus:ring-blue-500/20 text-sm w-80 transition-all"
            />
          </div>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-sm hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-600/20">
            <Plus className="w-5 h-5" /> Add Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {MOCK_PRODUCTS.map((product) => (
          <motion.div 
            key={product.id}
            whileHover={{ y: -8, scale: 1.02 }}
            onClick={() => onProductClick(product)}
            className="glass group cursor-pointer overflow-hidden rounded-[2.5rem] border border-white/5 hover:border-blue-500/30 transition-all shadow-xl"
          >
            <div className="aspect-[4/3] overflow-hidden relative">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-black uppercase text-white border border-white/10 shadow-lg">
                  {product.category}
                </span>
                {product.stock <= product.threshold && (
                  <span className="bg-red-500/80 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-black uppercase text-white shadow-lg shadow-red-500/20">
                    Low Stock
                  </span>
                )}
              </div>
              <div className="absolute bottom-4 right-4 bg-blue-600 text-white px-4 py-1.5 rounded-xl text-sm font-black shadow-xl">
                ${product.price}
              </div>
            </div>
            
            <div className="p-6">
              <div className="mb-4">
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">{product.sku}</p>
                <h3 className="text-lg font-bold text-white leading-tight group-hover:text-blue-400 transition-colors">{product.name}</h3>
              </div>
              
              <div className="flex items-center justify-between py-4 border-t border-white/5">
                <div>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-tighter mb-0.5">Quantity</p>
                  <p className={cn("text-xl font-bold", product.stock <= product.threshold ? "text-red-400" : "text-white")}>
                    {product.stock} <span className="text-xs font-normal text-slate-500">units</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-tighter mb-0.5">Supplier</p>
                  <p className="text-sm font-bold text-slate-300">{product.supplier.name}</p>
                </div>
              </div>

              <div className="w-full bg-white/5 h-1.5 rounded-full mt-2 overflow-hidden">
                <div 
                  className={cn(
                    "h-full rounded-full transition-all duration-1000",
                    product.stock <= product.threshold ? "bg-red-500" : "bg-blue-500"
                  )} 
                  style={{ width: `${Math.min(100, (product.stock / (product.threshold * 2)) * 100)}%` }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// --- Main Page ---

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedProduct, setSelectedProduct] = useState<InventoryItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleProductClick = (product: any) => {
    // Attempt to find full product info from MOCK_PRODUCTS first
    const fullProduct = MOCK_PRODUCTS.find(p => p.id === product.id || p.name === product.name) || MOCK_DETAILED_PRODUCT;
    setSelectedProduct(fullProduct);
    setIsModalOpen(true);
  };

  return (
    <div className="flex min-h-screen bg-[#0f172a] bg-[radial-gradient(circle_at_top_left,#1e293b,#0f172a)] font-sans antialiased text-slate-200">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 min-w-0 overflow-y-auto">
        <TopNav />
        
        <div className="p-8 max-w-[1600px] mx-auto space-y-12">
          {activeTab === 'dashboard' ? (
            <>
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white">Store Overview</h2>
              <p className="text-slate-400 mt-1">Here's what's happening with your business today.</p>
            </div>
            <div className="flex gap-3">
              <button className="glass bg-white/5 text-slate-300 px-5 py-2.5 rounded-xl border border-white/10 font-semibold text-sm hover:bg-white/10 transition-colors flex items-center gap-2 shadow-sm">
                <RefreshCw className="w-4 h-4" /> Sync All
              </button>
              <button className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-lg shadow-blue-600/20 border border-blue-500/50">
                <Plus className="w-4 h-4" /> New Sale
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            <StatCard title="Total Sales" value="156" trend={12.5} icon={ShoppingCart} color="blue" />
            <StatCard title="Total Revenue" value="$12,480" trend={8.2} icon={BarChart3} color="green" />
            <StatCard title="Transactions" value="48" trend={-2.4} icon={RefreshCw} color="blue" />
            <StatCard title="Low Stock" value="18 Items" trend={0} icon={AlertCircle} color="orange" />
            <StatCard title="New CRM" value="24" trend={15.3} icon={Users} color="blue" />
            <StatCard title="Active Bots" value="9/9" trend={5.7} icon={Zap} color="green" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Sales Analytics */}
            <div className="lg:col-span-8 glass p-8 rounded-[2.5rem] shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/5 blur-[100px] pointer-events-none"></div>
              <div className="flex justify-between items-center mb-8 relative z-10">
                <div>
                  <h3 className="text-lg font-bold text-white">Daily Sales Revenue</h3>
                  <p className="text-sm text-slate-400">Weekly sales performance comparison</p>
                </div>
                <select className="bg-white/5 border border-white/10 text-slate-300 rounded-xl text-xs font-bold uppercase tracking-wider px-4 py-2 outline-none cursor-pointer hover:bg-white/10 transition-colors">
                  <option className="bg-[#1e293b]">Last 7 Days</option>
                  <option className="bg-[#1e293b]">Last 30 Days</option>
                  <option className="bg-[#1e293b]">Year to Date</option>
                </select>
              </div>
              <div className="h-[350px] w-full relative z-10">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={MOCK_SALES_DATA}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis 
                      dataKey="day" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#94a3b8', fontSize: 12}}
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#94a3b8', fontSize: 12}}
                      tickFormatter={(val) => `$${val/1000}k`}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#3b82f6" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorRevenue)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Category Performance */}
            <div className="lg:col-span-4 glass p-8 rounded-[2.5rem] shadow-sm flex flex-col">
              <h3 className="text-lg font-bold text-white mb-1">Top Categories</h3>
              <p className="text-sm text-slate-400 mb-8">Sales by product category</p>
              
              <div className="flex-1 flex flex-col justify-center gap-8">
                <div className="h-[200px] w-full relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={MOCK_CATEGORY_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {MOCK_CATEGORY_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={[ '#3b82f6', '#10b981', '#f59e0b', '#6366f1' ][index % 4]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-2xl font-bold text-white">1.2k</span>
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Total Units</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {MOCK_CATEGORY_DATA.map((item, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: [ '#3b82f6', '#10b981', '#f59e0b', '#6366f1' ][i] }} />
                        <span className="text-sm font-medium text-slate-300">{item.name}</span>
                      </div>
                      <span className="text-sm font-bold text-white">{item.value} / $4.2k</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Inventory Section */}
            <div className="lg:col-span-7 glass p-8 rounded-[2.5rem] shadow-sm border border-white/5">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Inventory Alerts</h3>
                  <p className="text-sm text-slate-400">Products currently below threshold</p>
                </div>
                  <button 
                    onClick={() => setActiveTab('inventory')}
                    className="text-blue-400 font-bold text-xs hover:underline uppercase tracking-widest outline-none"
                  >
                    View Full Catalog
                  </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-slate-500 text-[10px] font-black uppercase tracking-widest">
                      <th className="pb-4 border-b border-white/5">Product</th>
                      <th className="pb-4 border-b border-white/5">Stock</th>
                      <th className="pb-4 border-b border-white/5">Status</th>
                      <th className="pb-4 border-b border-white/5">Supplier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: "Artisanal Roast Coffee 500g", stock: "4 units", status: "Critical", color: "text-red-400", supplier: "Peak Beans Co." },
                      { name: "Organic Soy Milk 1L", stock: "12 units", status: "Low", color: "text-orange-400", supplier: "Nature Dist." },
                      { name: "Eco Glass Cleaner", stock: "0 units", status: "Stockout", color: "text-red-500", supplier: "GreenClean Ltd." },
                    ].map((item, i) => (
                      <tr 
                        key={i} 
                        className="group hover:bg-white/5 transition-colors cursor-pointer"
                        onClick={() => handleProductClick(item)}
                      >
                        <td className="py-4 border-b border-white/5">
                          <div className="flex items-center gap-2">
                            <div>
                                <p className="font-bold text-white group-hover:text-blue-400 transition-colors">{item.name}</p>
                                <p className="text-[10px] text-slate-500 uppercase tracking-tighter">{item.id || `SKU-00${i+1}`}</p>
                            </div>
                            <Info className="w-3.5 h-3.5 text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        </td>
                        <td className="py-4 border-b border-white/5 font-mono font-bold text-sm text-slate-300">{item.stock}</td>
                        <td className="py-4 border-b border-white/5">
                          <span className={cn("text-[10px] font-black uppercase tracking-widest", item.color)}>
                            {item.status}
                          </span>
                        </td>
                        <td className="py-4 border-b border-white/5 text-xs text-slate-400">{item.supplier}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Automation Monitoring */}
            <div className="lg:col-span-5 glass p-8 rounded-[2.5rem] shadow-sm flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-blue-500/20 text-blue-400 rounded-xl border border-blue-500/20">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Automation Status</h3>
                  <p className="text-sm text-slate-400">Active n8n workflows</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {[
                  { name: "n8n: Supplier Reorder", status: "Running", color: "text-green-400" },
                  { name: "Daily PDF Report Email", status: "Scheduled", color: "text-blue-400" },
                  { name: "Low Stock SMS Alert", status: "Active", color: "text-green-400" },
                  { name: "Loyalty Point Sync", status: "Retrying", color: "text-orange-400" },
                ].map((aut, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        aut.status === 'Running' || aut.status === 'Active' ? "bg-green-400 animate-pulse" : "bg-orange-400"
                      )} />
                      <p className="text-sm font-bold text-slate-200">{aut.name}</p>
                    </div>
                    <span className={cn("text-[10px] font-black uppercase tracking-widest", aut.color)}>{aut.status}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-4">
                <div className="ai-panel glass border-blue-500/30 p-6 rounded-3xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-3xl pointer-events-none"></div>
                  <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-3 flex items-center gap-2 relative z-10">
                    <BrainCircuit className="w-4 h-4" /> AI Smart Insights
                  </h4>
                  <div className="space-y-2 relative z-10">
                    <div className="text-[11px] leading-relaxed p-2.5 rounded-xl bg-black/20 border-l-2 border-blue-500">
                      <strong>Predictive:</strong> Sales peak expected at 17:00 based on historical Monday data.
                    </div>
                    <div className="text-[11px] leading-relaxed p-2.5 rounded-xl bg-black/20 border-l-2 border-blue-500">
                      <strong>Inventory:</strong> "Coca-Cola 330ml" velocity increased. Order 5 cases now.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* CRM / Customer Analytics */}
            <div className="lg:col-span-4 glass p-8 rounded-[2.5rem] shadow-sm">
              <h3 className="text-lg font-bold text-white mb-1">Customer Loyalty</h3>
              <p className="text-sm text-slate-400 mb-6">Top performing customers & points</p>
              
              <div className="space-y-4">
                {[
                  { name: "Alice Johnson", orders: 24, points: 1250 },
                  { name: "Mark Smith", orders: 18, points: 840 },
                  { name: "Sarah Connor", orders: 15, points: 720 },
                ].map((c, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${c.name}`} className="w-10 h-10 rounded-full border border-white/10" />
                      <div>
                        <p className="text-sm font-bold text-white">{c.name}</p>
                        <p className="text-[10px] text-slate-500 uppercase font-black tracking-tighter">{c.orders} Orders • {c.points} Pts</p>
                      </div>
                    </div>
                    <button className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-5 bg-gradient-to-br from-blue-600/80 to-indigo-700/80 backdrop-blur-md rounded-3xl text-white border border-white/10 relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl rounded-full"></div>
                <div className="flex justify-between items-center mb-4 relative z-10">
                  <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Campaign Active</span>
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,1)]" />
                </div>
                <p className="text-sm font-bold mb-1 relative z-10">Double Points Weekend</p>
                <div className="w-full bg-white/20 h-1.5 rounded-full mt-2 relative z-10 overflow-hidden">
                  <div className="bg-white h-full w-[65%] rounded-full shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
                </div>
              </div>
            </div>

            {/* Best Selling Products */}
            <div className="lg:col-span-8 glass p-8 rounded-[2.5rem] shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-lg font-bold text-white">Best Selling Products</h3>
                  <p className="text-sm text-slate-400">Total units sold this month</p>
                </div>
              </div>
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: 'Coffee', sales: 400 },
                    { name: 'Milk', sales: 300 },
                    { name: 'Apples', sales: 200 },
                    { name: 'Bread', sales: 278 },
                    { name: 'Sugar', sales: 189 },
                    { name: 'Eggs', sales: 239 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <Tooltip 
                       cursor={{fill: 'rgba(255,255,255,0.05)'}}
                       contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}
                    />
                    <Bar dataKey="sales" fill="#3b82f6" radius={[6, 6, 0, 0]}>
                      {MOCK_SALES_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#3b82f6' : '#60a5fa'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 pb-20">
            {/* Live POS Feed */}
            <div className="glass-dark bg-[#0a1128]/60 p-8 rounded-[2.5rem] shadow-xl overflow-hidden relative border border-white/10 group">
              <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Live POS Feed</h3>
                    <p className="text-slate-500 text-xs italic font-medium uppercase tracking-widest">Real-time terminal activity</p>
                  </div>
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping"></div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {MOCK_TRANSACTIONS.map((tx) => (
                    <div key={tx.id} className="flex items-start gap-4 transform transition-all hover:translate-x-1 group/item">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border border-white/5 backdrop-blur-md",
                        tx.status === 'completed' ? "bg-green-500/10 text-green-400" : "bg-orange-500/10 text-orange-400"
                      )}>
                        <ShoppingCart className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-0.5">
                          <p className="text-sm font-bold text-slate-100 group-hover/item:text-blue-300 transition-colors">{tx.customer}</p>
                          <p className="text-sm font-mono text-white font-bold">${tx.amount}</p>
                        </div>
                        <div className="flex justify-between items-center text-[10px] uppercase font-black tracking-widest">
                          <span className={cn(tx.status === 'completed' ? "text-green-500" : "text-orange-500")}>
                            {tx.status}
                          </span>
                          <span className="text-slate-600">{tx.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none opacity-50"></div>
            </div>

            {/* Smart Insights Panel */}
            <div className="glass p-8 rounded-[2.5rem] shadow-sm xl:col-span-2 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none"></div>
              <div className="flex justify-between items-center mb-8 relative z-10">
                <div>
                  <h3 className="text-lg font-bold text-white">Advanced AI Intelligence</h3>
                  <p className="text-sm text-slate-400">Autonomous business modeling & strategy</p>
                </div>
                <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest backdrop-blur-md">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin-slow text-blue-400" /> Computing insights
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                {[
                  { title: "Inventory Velocity", desc: "Coca-Cola inventory is high but sales are slowing down. AI suggests bundle #42 with snacks.", icon: Boxes, color: "blue" },
                  { title: "Staff Efficiency", desc: "Labor optimization score: 84/100. Peak expected at 17:15. Deploy queue-busting mobile POS.", icon: Users, color: "green" },
                  { title: "Churn Prevention", desc: "3 elite customers detected low frequency. NEXUS CRM auto-issued personalized value rewards.", icon: BrainCircuit, color: "indigo" },
                  { title: "Risk Mitigation", desc: "Global logistics delay detected for Supplier 'Peak Beans'. Switching to backup local roast.", icon: AlertCircle, color: "orange" },
                ].map((insight, i) => (
                  <div key={i} className="p-5 rounded-3xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] hover:border-white/10 hover:-translate-y-1 transition-all group cursor-default">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={cn(
                        "p-2 rounded-lg",
                        insight.color === "blue" ? "bg-blue-500/10 text-blue-400" : 
                        insight.color === "green" ? "bg-green-500/10 text-green-400" : 
                        insight.color === "indigo" ? "bg-indigo-500/10 text-indigo-400" : "bg-orange-500/10 text-orange-400"
                      )}>
                        <insight.icon className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm font-bold text-white">{insight.title}</h4>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors font-medium">{insight.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
            </>
          ) : (activeTab === 'inventory' || activeTab === 'products') ? (
            <ProductsView onProductClick={handleProductClick} />
          ) : (
            <div className="flex flex-col items-center justify-center h-[60vh] text-slate-500 border border-white/5 rounded-[3rem] bg-white/[0.02]">
              <Package className="w-16 h-16 mb-4 opacity-20" />
              <h3 className="text-xl font-bold">Module Under Development</h3>
              <p className="text-sm max-w-xs text-center mt-2">The <span className="text-blue-400 font-bold uppercase tracking-wider">{activeTab}</span> component is scheduled for the next deployment phase.</p>
              <button 
                onClick={() => setActiveTab('dashboard')}
                className="mt-8 px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest transition-all"
              >
                Return to Dashboard
              </button>
            </div>
          )}
        </div>
      </main>

      <AIChatbot />

      <ProductDetailModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        product={selectedProduct || MOCK_DETAILED_PRODUCT} 
      />

      {/* Floating Action Button for Scanner/POS */}
      <motion.button 
        whileHover={{ scale: 1.05, y: -4 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-5 rounded-full shadow-[0_20px_50px_rgba(37,99,235,0.4)] flex items-center gap-4 font-bold text-lg hover:shadow-[0_20px_50px_rgba(37,99,235,0.6)] transition-all border-2 border-white/20 backdrop-blur-lg"
        id="scan-barcode"
      >
        <Smartphone className="w-6 h-6 shrink-0" />
        <span className="tracking-tight uppercase font-black text-sm">Scan POS Barcode</span>
      </motion.button>
    </div>
  );
}

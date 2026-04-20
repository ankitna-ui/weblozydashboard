import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Layers, 
  Settings, 
  Activity, 
  Server, 
  ShieldCheck, 
  ChevronRight, 
  Search, 
  Filter, 
  ArrowUpDown,
  Smartphone,
  Tablet,
  Cpu,
  Signal,
  Wifi,
  WifiOff,
  Battery,
  MapPin,
  Clock,
  Database,
  Lock,
  Download,
  Eye,
  Trash2,
  Edit2,
  Menu,
  Moon,
  Sun,
  X,
  RefreshCw,
  User,
  Bell,
  Globe,
  Mail,
  LogOut,
  HelpCircle,
  ToggleLeft,
  ToggleRight,
  CheckCircle,
  AlertTriangle,
  ShieldAlert,
  Fingerprint,
  FileText,
  Zap,
  HardDrive,
  BarChart2,
  Terminal
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, LineChart, Line, CartesianGrid } from 'recharts';
import { districts as initialDistricts, devices as initialDevices, pointDatabase as initialPoints } from './mockData';
import { Device, District } from './types';

// --- Helper Functions ---

const generateLogMessage = (deviceId: string) => {
  const actions = ['Syncing batch data...', 'GPS signal acquired', 'Battery level update', 'Heartbeat received', 'Upload complete', 'Checking firmware'];
  return `[${new Date().toLocaleTimeString()}] ${deviceId}: ${actions[Math.floor(Math.random() * actions.length)]}`;
};

// --- Components ---

interface SidebarProps {
  currentView: string;
  setView: (v: string) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  isOpen: boolean;
  closeMobileMenu: () => void;
}

const Sidebar = ({ currentView, setView, isDarkMode, toggleTheme, isOpen, closeMobileMenu }: SidebarProps) => {
  const menuItems = [
    { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
    { id: 'regions', icon: MapIcon, label: 'Regional' },
    { id: 'devices', icon: Layers, label: 'Devices' },
    { id: 'security', icon: ShieldCheck, label: 'Security' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  const handleNavClick = (id: string) => {
    setView(id);
    closeMobileMenu();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={closeMobileMenu}
        />
      )}

      {/* Sidebar Container */}
      <div className={`
        fixed top-0 left-0 h-full z-50 flex flex-col
        bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800
        transition-all duration-300 ease-in-out
        w-64 md:w-20 lg:w-64
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
      `}>
        {/* Logo Area */}
        <div className="h-16 flex items-center px-6 md:justify-center lg:justify-start border-b border-slate-100 dark:border-slate-800 relative">
          <div className="bg-blue-600 text-white p-1.5 rounded-md mr-3 md:mr-0 lg:mr-3 shrink-0">
            <span className="font-bold text-xl">W</span>
          </div>
          <span className="font-bold text-xl text-slate-800 dark:text-white md:hidden lg:block">Weblozy</span>
          
          {/* Mobile Close Button */}
          <button 
            onClick={closeMobileMenu}
            className="md:hidden absolute right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X size={20} />
          </button>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 py-6 space-y-2 overflow-y-auto custom-scrollbar">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center px-6 md:px-0 lg:px-6 py-3 transition-colors relative md:justify-center lg:justify-start
                ${currentView === item.id 
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                  : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}
              `}
              title={item.label}
            >
              {currentView === item.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 dark:bg-blue-500 rounded-r-full" />
              )}
              <item.icon size={22} strokeWidth={2} className="shrink-0" />
              <span className="ml-3 font-medium md:hidden lg:block">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Footer / Status */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex flex-col items-center lg:items-start">
          <div className="flex items-center space-x-3 text-slate-500 dark:text-slate-400 text-sm mb-4 md:hidden lg:flex">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0"></div>
              <span className="whitespace-nowrap">System Online</span>
          </div>
          <div className="hidden md:block lg:hidden w-2 h-2 rounded-full bg-green-500 animate-pulse mb-4"></div>
          
          <button 
            onClick={toggleTheme}
            className="w-full p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 dark:text-slate-500 transition-colors flex items-center justify-center"
            title="Toggle Dark Mode"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            <span className="ml-3 text-sm font-medium md:hidden lg:block">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </div>
    </>
  );
};

const Header = ({ title, breadcrumbs, toggleMobileMenu }: { title: string, breadcrumbs: string[], toggleMobileMenu: () => void }) => (
  <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 md:px-8 sticky top-0 z-30 transition-colors duration-300">
    <div className="flex items-center">
      <button 
        onClick={toggleMobileMenu}
        className="mr-4 md:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
      >
        <Menu size={20} />
      </button>

      <div className="flex items-center space-x-2 text-xs md:text-sm text-slate-500 dark:text-slate-400 overflow-hidden whitespace-nowrap">
        {breadcrumbs.map((crumb, index) => (
          <React.Fragment key={index}>
            <span className={`truncate ${index === breadcrumbs.length - 1 ? 'font-semibold text-slate-800 dark:text-slate-200' : 'hidden sm:inline'}`}>
              {crumb}
            </span>
            {index < breadcrumbs.length - 1 && (
               <ChevronRight size={14} className="hidden sm:inline" /> 
            )}
          </React.Fragment>
        ))}
         <span className="sm:hidden font-semibold text-slate-800 dark:text-slate-200 truncate">{breadcrumbs[breadcrumbs.length-1]}</span>
      </div>
    </div>

    <div className="flex items-center space-x-4">
      <div className="hidden md:flex items-center px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-semibold rounded-full border border-green-200 dark:border-green-800/50">
        <div className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 animate-pulse"></div>
        SYSTEM ONLINE
      </div>
      <div className="md:hidden w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></div>
      
      <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs border border-blue-200 dark:border-blue-800 cursor-pointer">
        JD
      </div>
    </div>
  </header>
);

// --- Views ---

// 1. Overview View
const Overview = ({ setView, devices, globalLogs }: { setView: (v: string) => void, devices: Device[], globalLogs: string[] }) => {
  const activeCount = devices.filter(d => d.status === 'Online').length;
  const inactiveCount = devices.length - activeCount;
  
  const pieData = [
    { name: 'Active', value: activeCount, color: '#10b981' },
    { name: 'Inactive', value: inactiveCount, color: '#94a3b8' },
  ];

  const activePercentage = Math.round((activeCount / devices.length) * 100) || 0;

  // Mock Traffic Data for Chart
  const trafficData = [
    { name: '00:00', upload: 400, download: 240 },
    { name: '04:00', upload: 300, download: 139 },
    { name: '08:00', upload: 200, download: 980 },
    { name: '12:00', upload: 278, download: 390 },
    { name: '16:00', upload: 189, download: 480 },
    { name: '20:00', upload: 239, download: 380 },
    { name: '24:00', upload: 349, download: 430 },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 animate-fade-in">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">System Overview</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Real-time telemetry and global fleet status.</p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-3">
           <button onClick={() => setView('regions')} className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-lg text-sm font-medium shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              Regional View
           </button>
           <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium shadow-sm hover:bg-blue-700 transition-colors flex items-center">
              <Download size={16} className="mr-2" />
              Export Report
           </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Devices */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
           <div className="flex justify-between items-start">
              <div>
                 <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Total Fleet</p>
                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{devices.length}</h3>
              </div>
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400">
                 <Server size={20} />
              </div>
           </div>
           <div className="mt-4 flex items-center text-xs text-green-600 dark:text-green-400 font-medium">
              <ArrowUpDown size={12} className="mr-1" />
              <span>+12 New Devices</span>
              <span className="text-slate-400 ml-1 font-normal">this week</span>
           </div>
        </div>

        {/* Online Status */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
           <div className="flex justify-between items-start">
              <div>
                 <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Online Status</p>
                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{activePercentage}%</h3>
              </div>
              <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg text-green-600 dark:text-green-400">
                 <Wifi size={20} />
              </div>
           </div>
           <div className="mt-4 w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-green-500 h-full transition-all duration-1000" style={{ width: `${activePercentage}%` }}></div>
           </div>
        </div>

        {/* Active Alerts */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
           <div className="flex justify-between items-start">
              <div>
                 <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Active Alerts</p>
                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">2</h3>
              </div>
              <div className="p-2 bg-amber-50 dark:bg-amber-900/20 rounded-lg text-amber-600 dark:text-amber-400">
                 <AlertTriangle size={20} />
              </div>
           </div>
           <div className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-amber-600 dark:text-amber-400">Low Battery</span> warnings detected
           </div>
        </div>

        {/* Network Load */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
           <div className="flex justify-between items-start">
              <div>
                 <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Network Load</p>
                 <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">1.2 GB/s</h3>
              </div>
              <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-600 dark:text-purple-400">
                 <Activity size={20} />
              </div>
           </div>
           <div className="mt-4">
              <div className="flex items-end space-x-1 h-6">
                 {[40, 60, 30, 70, 50, 80, 40, 60].map((h, i) => (
                    <div key={i} className="flex-1 bg-purple-100 dark:bg-purple-900/30 rounded-t-sm relative group">
                       <div className="absolute bottom-0 w-full bg-purple-500 rounded-t-sm" style={{ height: `${h}%` }}></div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Section */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
           <div className="flex justify-between items-center mb-6">
              <div>
                 <h3 className="text-base font-bold text-slate-800 dark:text-white">Network Traffic & Latency</h3>
                 <p className="text-xs text-slate-500 dark:text-slate-400">Real-time data throughput analysis</p>
              </div>
              <div className="flex items-center space-x-2">
                 <div className="flex items-center text-xs text-slate-500">
                    <span className="w-2 h-2 rounded-full bg-blue-500 mr-1"></span> Upload
                 </div>
                 <div className="flex items-center text-xs text-slate-500">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mr-1"></span> Download
                 </div>
              </div>
           </div>
           <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={trafficData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                       <linearGradient id="colorUp" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                       </linearGradient>
                       <linearGradient id="colorDown" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                       </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{fontSize: 12, fill: '#94a3b8'}} axisLine={false} tickLine={false} dy={10} />
                    <YAxis tick={{fontSize: 12, fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                    <Tooltip 
                       contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                       itemStyle={{ fontSize: '12px' }}
                    />
                    <Area type="monotone" dataKey="upload" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorUp)" />
                    <Area type="monotone" dataKey="download" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorDown)" />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Device Distribution Donut */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 flex flex-col">
           <h3 className="text-base font-bold text-slate-800 dark:text-white mb-2">Fleet Distribution</h3>
           <div className="flex-1 relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height={220}>
                 <PieChart>
                    <Pie
                       data={pieData}
                       cx="50%"
                       cy="50%"
                       innerRadius={60}
                       outerRadius={80}
                       paddingAngle={5}
                       dataKey="value"
                    >
                       {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                       ))}
                    </Pie>
                 </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                 <span className="text-3xl font-bold text-slate-800 dark:text-white">{activePercentage}%</span>
                 <span className="text-xs text-slate-400 uppercase tracking-wide">Online</span>
              </div>
           </div>
           <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="text-center p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                 <div className="text-xs text-slate-500 mb-1">Active</div>
                 <div className="font-bold text-slate-800 dark:text-white">{activeCount}</div>
              </div>
              <div className="text-center p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                 <div className="text-xs text-slate-500 mb-1">Inactive</div>
                 <div className="font-bold text-slate-800 dark:text-white">{inactiveCount}</div>
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Network Visualization */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 relative overflow-hidden h-[350px]">
           <div className="absolute top-4 left-6 z-10">
              <h3 className="text-base font-bold text-slate-800 dark:text-white">Live Network Map</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Active node connections</p>
           </div>
           
           <div className="absolute inset-0 flex items-center justify-center">
              {/* Grid Background */}
              <div className="absolute inset-0 opacity-[0.03]" 
                   style={{ 
                      backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
                      backgroundSize: '40px 40px'
                   }}>
              </div>
              
              {/* Central Server */}
              <div className="relative z-10">
                 <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30 animate-pulse">
                    <Server className="text-white" size={32} />
                 </div>
                 {/* Orbits */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-slate-200 dark:border-slate-700 rounded-full opacity-50"></div>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-slate-200 dark:border-slate-700 rounded-full opacity-30"></div>
              </div>

              {/* Satellite Nodes */}
              {[...Array(6)].map((_, i) => {
                 const angle = (i * 60) * (Math.PI / 180);
                 const x = Math.cos(angle) * 140;
                 const y = Math.sin(angle) * 140;
                 return (
                    <div 
                       key={i}
                       className="absolute w-3 h-3 bg-green-500 rounded-full shadow-sm z-10"
                       style={{ transform: `translate(${x}px, ${y}px)` }}
                    >
                       <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
                    </div>
                 );
              })}
           </div>

           <div className="absolute bottom-4 right-6 flex items-center space-x-2 text-xs text-slate-400 bg-white/80 dark:bg-slate-900/80 backdrop-blur px-2 py-1 rounded border border-slate-100 dark:border-slate-800">
               <div className="w-2 h-2 rounded-full bg-green-500"></div>
               <span>Nodes Operational</span>
           </div>
        </div>

        {/* Terminal / Live Logs */}
        <div className="bg-slate-900 rounded-xl shadow-lg border border-slate-800 p-0 overflow-hidden flex flex-col h-[350px]">
           <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                 <div className="flex space-x-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                 </div>
                 <span className="ml-2 text-xs font-mono text-slate-400">sys_admin@weblozy:~/logs</span>
              </div>
              <Activity size={14} className="text-slate-600" />
           </div>
           
           <div className="flex-1 p-4 font-mono text-xs overflow-y-auto custom-scrollbar bg-slate-900 text-slate-300">
              <div className="space-y-2">
                 {globalLogs.map((log, i) => (
                    <div key={i} className="flex space-x-2 animate-fade-in">
                       <span className="text-blue-500 shrink-0">➜</span>
                       <span className={log.includes('OFFLINE') ? 'text-red-400' : 'text-slate-300'}>
                          {log}
                       </span>
                    </div>
                 ))}
                 <div className="flex space-x-2">
                    <span className="text-blue-500 shrink-0">➜</span>
                    <span className="animate-pulse">_</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

// 2. Regions View
const Regions = ({ setView, districts }: { setView: (v: string) => void, districts: District[] }) => {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="mb-8">
        <h2 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white">Regional Overview</h2>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-4 mt-4 flex flex-col md:flex-row md:items-center justify-between shadow-sm">
          <div className="mb-4 md:mb-0">
            <h3 className="font-semibold text-slate-800 dark:text-white">Hierarchical Organization</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Devices are aligned district-wise as per delivery mapping.</p>
          </div>
          <div className="flex space-x-4 md:space-x-6 text-sm font-medium">
             <span className="text-green-600 dark:text-green-400">92% Online</span>
             <span className="text-slate-400 dark:text-slate-600">|</span>
             <span className="text-amber-600 dark:text-amber-400">8% Maintenance</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {districts.map((district) => {
           let icon = <Activity size={24} className="text-blue-500" />;
           let bgClass = "bg-blue-50 dark:bg-blue-900/20";
           if (district.name.includes('Hub')) { icon = <Server size={24} className="text-purple-500" />; bgClass="bg-purple-50 dark:bg-purple-900/20"; }
           if (district.name.includes('Zone')) { icon = <MapPin size={24} className="text-amber-500" />; bgClass="bg-amber-50 dark:bg-amber-900/20"; }
           if (district.name.includes('Sector')) { icon = <MapIcon size={24} className="text-emerald-500" />; bgClass="bg-emerald-50 dark:bg-emerald-900/20"; }

           const percentage = district.totalUnits > 0 ? Math.round((district.activeUnits / district.totalUnits) * 100) : 0;

           return (
            <div key={district.id} className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all p-5 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2.5 rounded-lg ${bgClass}`}>
                    {icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-800 dark:text-white text-sm truncate">{district.name}</h3>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">{district.id}</p>
                  </div>
                </div>
                <span className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded border 
                  ${district.status === 'LIVE' ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-900' : 
                    district.status === 'CHECK' ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-900' : 
                    'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'}`}>
                  {district.status}
                </span>
              </div>

              <div className="flex-1 space-y-4">
                 <div className="flex justify-between items-end">
                    <div className="text-sm text-slate-500 dark:text-slate-400">Total Units</div>
                    <div className="text-2xl font-bold text-slate-800 dark:text-white">{district.totalUnits}</div>
                 </div>
                 
                 <div className="space-y-1">
                   <div className="flex justify-between text-xs">
                     <span className="font-medium text-slate-600 dark:text-slate-400">{district.activeUnits} Active</span>
                     <span className="text-slate-400 dark:text-slate-500">{district.offlineUnits} Offline</span>
                   </div>
                   <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                     <div 
                        className={`h-full transition-all duration-500 ${district.status === 'LIVE' ? 'bg-green-500' : 'bg-amber-400'}`} 
                        style={{ width: `${percentage}%` }}
                     />
                   </div>
                 </div>

                 <div className="flex justify-between items-center pt-2 border-t border-slate-50 dark:border-slate-800">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Uptime {district.uptime}%</span>
                 </div>
              </div>

              <button 
                onClick={() => setView('devices')}
                className="mt-5 w-full py-2 bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-700 transition-colors flex items-center justify-center group"
              >
                <span>View Devices</span>
                <ChevronRight size={14} className="ml-1 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
           );
        })}
      </div>
    </div>
  );
};

// 3. Device List View
const DeviceList = ({ setView, onSelectDevice, devices }: { setView: (v: string) => void, onSelectDevice: (id: string) => void, devices: Device[] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'All' | 'Online' | 'Offline'>('All');
  const [sortType, setSortType] = useState<'ID' | 'Battery' | 'Status'>('ID');

  const filteredDevices = useMemo(() => {
    return devices
      .filter(d => {
        const matchesSearch = d.id.toLowerCase().includes(searchTerm.toLowerCase()) || d.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterType === 'All' 
          ? true 
          : filterType === 'Online' ? d.status === 'Online' : d.status !== 'Online';
        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => {
        if (sortType === 'Battery') return b.battery - a.battery;
        if (sortType === 'Status') return a.status.localeCompare(b.status);
        return a.id.localeCompare(b.id);
      });
  }, [devices, searchTerm, filterType, sortType]);

  const toggleFilter = () => {
    const next = filterType === 'All' ? 'Online' : filterType === 'Online' ? 'Offline' : 'All';
    setFilterType(next);
  };

  const toggleSort = () => {
    const next = sortType === 'ID' ? 'Battery' : sortType === 'Battery' ? 'Status' : 'ID';
    setSortType(next);
  };

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/50 rounded-lg p-4 mb-8 flex flex-col sm:flex-row items-start space-y-3 sm:space-y-0 sm:space-x-4">
         <div className="bg-white dark:bg-slate-800 p-2 rounded-full shadow-sm text-blue-500 mt-1 shrink-0">
           <Lock size={18} />
         </div>
         <div>
           <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Licence-Key Based Access</h3>
           <p className="text-sm text-slate-600 dark:text-slate-400">Each device is uniquely identified and accessed using a predefined PTS Licence Key.</p>
           <div className="mt-2 flex flex-wrap gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
              <span className="bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-blue-100 dark:border-blue-900 text-slate-800 dark:text-slate-200">Total: {devices.length}</span>
              <span className="bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded border border-green-200 dark:border-green-900 text-green-800 dark:text-green-300">Online: {devices.filter(d => d.status === 'Online').length}</span>
           </div>
         </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by Licence Key or ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex w-full md:w-auto space-x-2">
            <button 
              onClick={toggleFilter}
              className="flex-1 md:flex-none justify-center flex items-center space-x-1 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
               <Filter size={14} />
               <span>Filter: {filterType}</span>
            </button>
            <button 
              onClick={toggleSort}
              className="flex-1 md:flex-none justify-center flex items-center space-x-1 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
               <ArrowUpDown size={14} />
               <span>Sort: {sortType}</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium uppercase text-xs">
              <tr>
                <th className="px-6 py-4">PTS Licence Key</th>
                <th className="px-6 py-4">Device Name / ID</th>
                <th className="px-6 py-4">Assigned District</th>
                <th className="px-6 py-4">Signal / Sync</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredDevices.map((device) => (
                <tr key={device.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="font-mono text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded text-xs">{device.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                        {device.type === 'Tablet' ? <Tablet size={16} className="text-slate-500 dark:text-slate-400" /> : <Smartphone size={16} className="text-slate-500 dark:text-slate-400" />}
                      </div>
                      <div>
                        <div className="font-medium text-slate-800 dark:text-white">{device.name}</div>
                        <div className="text-xs text-slate-400 flex items-center">
                          v2.4.1
                          <span className="mx-2">•</span>
                          <span className={`${device.battery < 20 ? 'text-red-500' : 'text-slate-400'}`}>{device.battery}% Battery</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{device.district}</td>
                  <td className="px-6 py-4">
                     <div className="flex flex-col">
                        <div className="flex items-center space-x-1 mb-1">
                          {[1,2,3,4].map(i => (
                            <div key={i} className={`w-1 h-${i+1} rounded-sm ${device.status === 'Online' && i < 3 ? 'bg-green-500' : 'bg-slate-200 dark:bg-slate-700'}`}></div>
                          ))}
                        </div>
                        <span className="text-xs text-slate-500 dark:text-slate-500">{device.lastSync}</span>
                     </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                      ${device.status === 'Online' ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800/50' : 
                        device.status === 'Offline' ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800/50' :
                        'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/50'}`}>
                       <div className={`w-1.5 h-1.5 rounded-full mr-1.5 
                          ${device.status === 'Online' ? 'bg-green-500' : 
                            device.status === 'Offline' ? 'bg-red-500' : 'bg-amber-500'}`} />
                       {device.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => onSelectDevice(device.id)}
                      className={`text-xs font-medium px-3 py-1.5 rounded border transition-colors
                        ${device.status === 'Online' 
                          ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/50' 
                          : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
                    >
                      {device.status === 'Online' ? 'Dashboard' : 'Cached Data'}
                    </button>
                  </td>
                </tr>
              ))}
              {filteredDevices.length === 0 && (
                 <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-slate-500 dark:text-slate-400 text-sm">
                       No devices found matching your filters.
                    </td>
                 </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-sm text-slate-500 dark:text-slate-400">
           <span>Showing 1-{filteredDevices.length} of {devices.length}</span>
        </div>
      </div>
    </div>
  );
};

// 4. Device Detail (Live + Offline modes)
const DeviceDetail = ({ deviceId, onBack, devices }: { deviceId: string, onBack: () => void, devices: Device[] }) => {
  const device = devices.find(d => d.id === deviceId) || devices[0];
  const [mode, setMode] = useState<'live' | 'offline'>(device.status === 'Online' ? 'live' : 'offline');
  const [chartData, setChartData] = useState(Array.from({ length: 20 }, (_, i) => ({ time: i, elevation: 200 + Math.random() * 10 })));
  const [logs, setLogs] = useState<string[]>([generateLogMessage(device.id)]);

  // Simulate Live Data
  useEffect(() => {
    if (mode !== 'live' || device.status !== 'Online') return;

    const interval = setInterval(() => {
       setChartData(prev => {
          const newData = [...prev.slice(1), { time: prev[prev.length - 1].time + 1, elevation: 200 + Math.random() * 15 }];
          return newData;
       });
       if (Math.random() > 0.7) {
          setLogs(prev => [generateLogMessage(device.id), ...prev.slice(0, 9)]);
       }
    }, 1000);

    return () => clearInterval(interval);
  }, [mode, device.status, device.id]);

  // If device goes offline while viewing live, switch mode
  useEffect(() => {
     if (device.status !== 'Online' && mode === 'live') {
        setMode('offline');
     }
  }, [device.status, mode]);

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 md:space-y-8">
       {/* Mode Toggle Control Panel */}
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors gap-4">
          <div className="w-full md:w-auto">
            <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center">
               <button onClick={onBack} className="mr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                 <ChevronRight className="rotate-180" size={24} />
               </button>
               <span className="truncate max-w-[200px]">{device.name}</span>
               <span className="hidden sm:inline-block ml-3 text-xs font-mono font-normal bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-500 dark:text-slate-400">{device.id}</span>
            </h2>
            <div className="sm:hidden mt-1 ml-9 text-xs font-mono text-slate-500 dark:text-slate-400">{device.id}</div>
          </div>
          <div className="flex w-full md:w-auto bg-slate-100 dark:bg-slate-950 p-1 rounded-lg relative">
             <button 
               onClick={() => device.status === 'Online' && setMode('live')}
               disabled={device.status !== 'Online'}
               className={`flex-1 md:flex-none justify-center px-4 py-1.5 text-sm font-medium rounded-md transition-all flex items-center space-x-2 
                 ${mode === 'live' ? 'bg-white dark:bg-slate-800 text-green-700 dark:text-green-400 shadow-sm' : 'text-slate-500 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}
                 ${device.status !== 'Online' ? 'opacity-50 cursor-not-allowed' : ''}
               `}
             >
               <Activity size={16} className={mode === 'live' ? "animate-pulse" : ""} />
               <span>Live</span>
             </button>
             <button 
               onClick={() => setMode('offline')}
               className={`flex-1 md:flex-none justify-center px-4 py-1.5 text-sm font-medium rounded-md transition-all flex items-center space-x-2 ${mode === 'offline' ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm' : 'text-slate-500 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
             >
               <Database size={16} />
               <span>Database</span>
             </button>
          </div>
       </div>

       {mode === 'live' ? (
         // --- LIVE VIEW ---
         <div className="space-y-6 animate-fade-in">
           {/* Top Status Bar */}
           <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-colors">
              <div className="flex items-center space-x-4">
                 <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg shrink-0">
                    <Tablet size={24} className="text-slate-700 dark:text-slate-300" />
                 </div>
                 <div>
                    <div className="font-bold text-slate-900 dark:text-white">{device.id}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{device.name}</div>
                 </div>
              </div>
              <div className="w-full md:w-auto flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 md:text-right border-t md:border-t-0 border-slate-100 dark:border-slate-800 pt-4 md:pt-0">
                 <div className="w-full sm:w-auto px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-bold rounded-full border border-green-200 dark:border-green-800/50 animate-pulse flex items-center justify-center sm:justify-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2" />
                    LIVE STREAM ACTIVE
                 </div>
                 <div className="flex w-full sm:w-auto justify-between sm:justify-end gap-8">
                    <div>
                       <div className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">Last Update</div>
                       <div className="font-mono text-sm font-medium text-slate-800 dark:text-slate-200">Just now</div>
                    </div>
                    <div>
                       <div className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">Session Duration</div>
                       <div className="font-mono text-sm font-medium text-slate-800 dark:text-slate-200">04:12:33</div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column: Metrics */}
              <div className="space-y-6">
                 {/* Speed & Accuracy */}
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                       <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Speed</h4>
                       <div className="mt-2 flex items-baseline">
                          <span className="text-4xl font-bold text-slate-900 dark:text-white">{(Math.random() * 5 + 40).toFixed(1)}</span>
                          <span className="ml-1 text-sm text-slate-500 dark:text-slate-400">km/h</span>
                       </div>
                       <div className="mt-2 w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-blue-500 h-full w-[45%] transition-all duration-1000"></div>
                       </div>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                       <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Accuracy</h4>
                       <div className="mt-2 flex items-baseline">
                          <span className="text-4xl font-bold text-slate-900 dark:text-white">{(Math.random() * 0.5 + 1.0).toFixed(1)}</span>
                          <span className="ml-1 text-sm text-slate-500 dark:text-slate-400">meters</span>
                       </div>
                       <div className="mt-2 flex items-center text-xs text-green-600 dark:text-green-400 font-medium">
                          <Wifi size={12} className="mr-1" />
                          14 Sats
                       </div>
                    </div>
                 </div>

                 {/* Battery & Points */}
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                       <div className="flex justify-between">
                         <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Battery</h4>
                         <Battery size={18} className={`${device.battery < 20 ? 'text-red-500' : 'text-green-500'}`} />
                       </div>
                       <div className="mt-2 flex items-baseline">
                          <span className="text-4xl font-bold text-slate-900 dark:text-white">{device.battery}</span>
                          <span className="ml-1 text-sm text-slate-500 dark:text-slate-400">%</span>
                       </div>
                       <div className="mt-1 text-xs text-slate-400">Discharging (-2%/hr)</div>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                       <div className="flex justify-between">
                         <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Points</h4>
                         <MapPin size={18} className="text-purple-500" />
                       </div>
                       <div className="mt-2 flex items-baseline">
                          <span className="text-3xl font-bold text-slate-900 dark:text-white">1,204</span>
                       </div>
                       <div className="mt-1 text-xs text-green-600 dark:text-green-400">+12 since last sync</div>
                    </div>
                 </div>

                 {/* Elevation Chart */}
                 <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm h-64 transition-colors">
                    <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-4">Elevation Profile (Live)</h4>
                    <ResponsiveContainer width="100%" height="80%">
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="colorElev" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <Area type="monotone" isAnimationActive={false} dataKey="elevation" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorElev)" />
                        <XAxis hide />
                        <YAxis domain={['auto', 'auto']} hide />
                        <Tooltip 
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            itemStyle={{ fontSize: '12px' }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                 </div>
              </div>

              {/* Right Column: Map & Logs */}
              <div className="lg:col-span-2 space-y-6">
                 {/* Map Placeholder */}
                 <div className="bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-inner h-[300px] md:h-[400px] relative overflow-hidden group transition-colors">
                    <div className="absolute inset-0 opacity-30" 
                         style={{ 
                            backgroundImage: 'linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)',
                            backgroundSize: '40px 40px'
                         }}>
                    </div>
                    {/* Fake Map Elements */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                       <div className="relative">
                          <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg z-10 relative"></div>
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-blue-400 rounded-full opacity-30 animate-ping"></div>
                       </div>
                    </div>
                    {/* Path line */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                       <path d="M 100 300 Q 250 250 350 200 T 500 200" stroke="#94a3b8" strokeWidth="3" strokeDasharray="6 4" fill="none" />
                    </svg>
                    
                    <div className="absolute bottom-4 left-4 right-4 md:right-auto bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-2 rounded-lg shadow-sm text-xs border border-white dark:border-slate-700">
                       <div className="font-bold text-slate-800 dark:text-white">Current Location</div>
                       <div className="text-slate-500 dark:text-slate-400 truncate">Lat: 28.6139 N | Lon: 77.2090 E</div>
                    </div>
                 </div>

                 {/* System Log (Terminal Style) */}
                 <div className="bg-slate-900 rounded-xl shadow-lg border border-slate-800 p-0 overflow-hidden flex flex-col h-[300px]">
                    <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                       <div className="flex items-center space-x-2">
                          <div className="flex space-x-1.5">
                             <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                             <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                             <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                          </div>
                          <span className="ml-2 text-xs font-mono text-slate-400">device_link@{device.id.toLowerCase()}</span>
                       </div>
                       <Terminal size={14} className="text-slate-600" />
                    </div>
                    
                    <div className="flex-1 p-4 font-mono text-xs overflow-y-auto custom-scrollbar bg-slate-900 text-slate-300">
                       <div className="space-y-2">
                          {logs.map((log, i) => (
                             <div key={i} className="flex space-x-2 animate-fade-in">
                                <span className="text-green-500 shrink-0">➜</span>
                                <span className="text-slate-300">
                                   {log}
                                </span>
                             </div>
                          ))}
                          <div className="flex space-x-2">
                             <span className="text-green-500 shrink-0">➜</span>
                             <span className="animate-pulse">_</span>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
         </div>
       ) : (
         // --- OFFLINE/DATABASE VIEW ---
         <div className="space-y-6 animate-fade-in">
           <div className="bg-slate-800 dark:bg-slate-950 rounded-xl p-6 text-white flex flex-col md:flex-row items-start md:items-center justify-between border border-transparent dark:border-slate-800">
              <div className="flex items-start space-x-4 mb-4 md:mb-0">
                 <div className="p-3 bg-slate-700 dark:bg-slate-800 rounded-lg shrink-0">
                    <Database size={24} className="text-slate-300" />
                 </div>
                 <div>
                    <h3 className="font-bold text-lg">Local Database Access</h3>
                    <p className="text-slate-300 text-sm max-w-xl">When offline, only collected point database data is accessible (Read-Only).</p>
                 </div>
              </div>
              <div className="px-3 py-1 bg-slate-700 dark:bg-slate-800 border border-slate-600 dark:border-slate-700 rounded text-xs font-mono text-slate-300">
                 Last Sync: {device.lastSync}
              </div>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Sidebar Stats */}
              <div className="space-y-6">
                 <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 transition-colors">
                    <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-4">Database Statistics</h4>
                    <div className="flex justify-between items-end mb-6">
                       <div>
                          <div className="text-sm text-slate-500 dark:text-slate-400">Total Points</div>
                          <div className="text-3xl font-bold text-slate-800 dark:text-white">1,204</div>
                       </div>
                       <div className="text-right">
                          <div className="text-sm text-slate-500 dark:text-slate-400">Storage</div>
                          <div className="text-xl font-bold text-slate-800 dark:text-white">4.2<span className="text-sm font-normal text-slate-500 dark:text-slate-400">MB</span></div>
                       </div>
                    </div>
                    
                    <div className="space-y-3">
                       <div>
                          <div className="flex justify-between text-xs mb-1">
                             <span className="font-medium text-slate-700 dark:text-slate-300">Survey</span>
                             <span className="font-bold text-slate-800 dark:text-white">850</span>
                          </div>
                          <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                             <div className="bg-blue-500 h-full w-[70%]"></div>
                          </div>
                       </div>
                       <div>
                          <div className="flex justify-between text-xs mb-1">
                             <span className="font-medium text-slate-700 dark:text-slate-300">Stakeout</span>
                             <span className="font-bold text-slate-800 dark:text-white">354</span>
                          </div>
                          <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                             <div className="bg-purple-500 h-full w-[30%]"></div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Data Table */}
              <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col transition-colors">
                 <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="font-bold text-slate-800 dark:text-white">All Records <span className="ml-2 px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full text-xs font-normal">1204</span></div>
                    <div className="relative w-full sm:w-64">
                       <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                       <input 
                         type="text" 
                         placeholder="Search point ID..." 
                         className="w-full pl-9 pr-3 py-1.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-500"
                       />
                    </div>
                 </div>
                 
                 <div className="overflow-x-auto flex-1">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                       <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium uppercase text-[10px]">
                          <tr>
                             <th className="px-4 py-3 w-10"></th>
                             <th className="px-4 py-3">Point ID</th>
                             <th className="px-4 py-3">Type</th>
                             <th className="px-4 py-3">Coordinates (N, E, Z)</th>
                             <th className="px-4 py-3">Timestamp</th>
                             <th className="px-4 py-3">Code / Note</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono text-xs">
                          {initialPoints.map((pt) => (
                             <tr key={pt.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                <td className="px-4 py-3 text-slate-400"><Lock size={12} /></td>
                                <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300">{pt.id}</td>
                                <td className="px-4 py-3">
                                   <span className={`px-2 py-0.5 rounded text-[10px] 
                                      ${pt.type === 'Survey' ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' :
                                        pt.type === 'Stakeout' ? 'bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' :
                                        'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>
                                      {pt.type}
                                   </span>
                                </td>
                                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{pt.coordinates}</td>
                                <td className="px-4 py-3 text-slate-500 dark:text-slate-500">{pt.timestamp}</td>
                                <td className="px-4 py-3 text-slate-600 dark:text-slate-400 italic">{pt.note}</td>
                             </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>

                 <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex justify-end space-x-2">
                     <button className="w-8 h-8 flex items-center justify-center border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-50 dark:hover:bg-slate-800"><ChevronRight className="rotate-180" size={14} /></button>
                     <button className="w-8 h-8 flex items-center justify-center bg-slate-800 dark:bg-slate-700 text-white rounded text-xs">1</button>
                     <button className="w-8 h-8 flex items-center justify-center border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-50 dark:hover:bg-slate-800 text-xs">2</button>
                     <button className="w-8 h-8 flex items-center justify-center border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-50 dark:hover:bg-slate-800"><ChevronRight size={14} /></button>
                 </div>
              </div>
           </div>
         </div>
       )}
    </div>
  );
};

// 5. Security View
const Security = () => {
  const [securityState, setSecurityState] = useState({
    lockdown: false,
    geofence: true,
    strictAuth: true,
    apiRateLimit: true
  });

  const toggle = (key: keyof typeof securityState) => {
    setSecurityState(prev => ({...prev, [key]: !prev[key]}));
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 animate-fade-in">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center">
              <ShieldCheck className="mr-3 text-blue-600 dark:text-blue-500" size={32} />
              Security Operations Center
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Real-time threat monitoring and access control protocols.</p>
          </div>
          <div className="flex items-center space-x-2">
             <span className="flex items-center space-x-1.5 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold rounded-full border border-green-200 dark:border-green-800">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span>SYSTEM SECURE</span>
             </span>
             <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-mono rounded border border-slate-200 dark:border-slate-700">
                ENC: AES-256-GCM
             </span>
          </div>
       </div>

       {/* Key Metrics Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
             <div className="flex justify-between items-start">
                <div>
                   <p className="text-xs font-bold text-slate-500 uppercase">Threats Blocked (24h)</p>
                   <h3 className="text-2xl font-bold text-slate-800 dark:text-white mt-1">142</h3>
                </div>
                <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-lg text-red-500"><ShieldAlert size={20} /></div>
             </div>
             <div className="mt-4 w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-red-500 h-full w-[12%]"></div>
             </div>
             <p className="text-[10px] text-slate-400 mt-2">12% increase from yesterday</p>
          </div>
          
          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
             <div className="flex justify-between items-start">
                <div>
                   <p className="text-xs font-bold text-slate-500 uppercase">Active Sessions</p>
                   <h3 className="text-2xl font-bold text-slate-800 dark:text-white mt-1">3</h3>
                </div>
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-500"><User size={20} /></div>
             </div>
             <div className="flex -space-x-2 mt-4">
                <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white dark:border-slate-900 flex items-center justify-center text-[10px] font-bold">JD</div>
                <div className="w-8 h-8 rounded-full bg-slate-300 border-2 border-white dark:border-slate-900"></div>
                <div className="w-8 h-8 rounded-full bg-slate-400 border-2 border-white dark:border-slate-900"></div>
             </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
             <div className="flex justify-between items-start">
                <div>
                   <p className="text-xs font-bold text-slate-500 uppercase">Compliance Score</p>
                   <h3 className="text-2xl font-bold text-slate-800 dark:text-white mt-1">98%</h3>
                </div>
                <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg text-green-500"><CheckCircle size={20} /></div>
             </div>
             <div className="mt-4 w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-green-500 h-full w-[98%]"></div>
             </div>
             <p className="text-[10px] text-slate-400 mt-2">ISO 27001 Certified</p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
             <div className="flex justify-between items-start">
                <div>
                   <p className="text-xs font-bold text-slate-500 uppercase">Network Load</p>
                   <h3 className="text-2xl font-bold text-slate-800 dark:text-white mt-1">45ms</h3>
                </div>
                <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-500"><Activity size={20} /></div>
             </div>
             <div className="mt-4 flex items-center space-x-1">
                 {[1,2,3,4,5,6,7,8].map(i => (
                     <div key={i} className={`h-4 w-1 rounded-full ${i < 4 ? 'bg-green-500' : i < 6 ? 'bg-green-300' : 'bg-slate-200 dark:bg-slate-700'}`}></div>
                 ))}
             </div>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Controls */}
          <div className="lg:col-span-1 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
             <h3 className="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                <Settings size={18} className="mr-2 text-slate-400" />
                Security Policies
             </h3>
             
             <div className="space-y-6">
                <div className="flex items-center justify-between">
                   <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg ${securityState.lockdown ? 'bg-red-100 text-red-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}><Lock size={18} /></div>
                      <div>
                         <div className="text-sm font-bold text-slate-700 dark:text-slate-200">System Lockdown</div>
                         <div className="text-xs text-slate-500">Block all non-admin access</div>
                      </div>
                   </div>
                   <button onClick={() => toggle('lockdown')} className={`w-12 h-6 rounded-full p-1 transition-colors ${securityState.lockdown ? 'bg-red-500' : 'bg-slate-300'}`}>
                      <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform ${securityState.lockdown ? 'translate-x-6' : ''}`} />
                   </button>
                </div>

                <div className="flex items-center justify-between">
                   <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg ${securityState.geofence ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}><Globe size={18} /></div>
                      <div>
                         <div className="text-sm font-bold text-slate-700 dark:text-slate-200">IP Geofencing</div>
                         <div className="text-xs text-slate-500">Restrict access to HQ region</div>
                      </div>
                   </div>
                   <button onClick={() => toggle('geofence')} className={`w-12 h-6 rounded-full p-1 transition-colors ${securityState.geofence ? 'bg-blue-500' : 'bg-slate-300'}`}>
                      <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform ${securityState.geofence ? 'translate-x-6' : ''}`} />
                   </button>
                </div>

                <div className="flex items-center justify-between">
                   <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg ${securityState.strictAuth ? 'bg-purple-100 text-purple-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}><Fingerprint size={18} /></div>
                      <div>
                         <div className="text-sm font-bold text-slate-700 dark:text-slate-200">Biometric Enforcement</div>
                         <div className="text-xs text-slate-500">Require 2FA for all logins</div>
                      </div>
                   </div>
                   <button onClick={() => toggle('strictAuth')} className={`w-12 h-6 rounded-full p-1 transition-colors ${securityState.strictAuth ? 'bg-purple-500' : 'bg-slate-300'}`}>
                      <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform ${securityState.strictAuth ? 'translate-x-6' : ''}`} />
                   </button>
                </div>
             </div>

             <div className="mt-8 p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/30 rounded-lg">
                <div className="flex items-center space-x-2 text-amber-700 dark:text-amber-500 mb-2">
                   <AlertTriangle size={16} />
                   <span className="text-xs font-bold uppercase">Security Alert</span>
                </div>
                <p className="text-xs text-amber-800 dark:text-amber-400 leading-relaxed">
                   3 failed login attempts detected from IP 192.168.4.22 in the last 10 minutes. Address has been temporarily blocklisted.
                </p>
             </div>
          </div>

          {/* Activity Logs */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
             <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                <h3 className="font-bold text-slate-800 dark:text-white flex items-center">
                   <FileText size={18} className="mr-2 text-slate-400" />
                   Security Audit Log
                </h3>
                <button className="text-xs text-blue-600 hover:underline">Export CSV</button>
             </div>
             
             <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                   <thead className="bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 font-medium uppercase text-[10px]">
                      <tr>
                         <th className="px-4 py-3">Timestamp</th>
                         <th className="px-4 py-3">Event Type</th>
                         <th className="px-4 py-3">Source IP</th>
                         <th className="px-4 py-3">Status</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {[
                         { time: '14:42:05', event: 'API Key Validation', ip: '10.0.0.5', status: 'Success', severity: 'low' },
                         { time: '14:38:12', event: 'Unusual Traffic Spike', ip: '45.33.22.11', status: 'Flagged', severity: 'medium' },
                         { time: '14:35:00', event: 'Admin Login', ip: '192.168.1.1', status: 'Success', severity: 'low' },
                         { time: '14:15:22', event: 'SQL Injection Attempt', ip: '185.22.1.4', status: 'Blocked', severity: 'high' },
                         { time: '13:55:40', event: 'Device Registration', ip: '10.0.0.12', status: 'Success', severity: 'low' },
                         { time: '13:42:10', event: 'Firmware Checksum', ip: 'System', status: 'Verified', severity: 'low' },
                      ].map((log, i) => (
                         <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                            <td className="px-4 py-3 font-mono text-xs text-slate-500">{log.time}</td>
                            <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300">{log.event}</td>
                            <td className="px-4 py-3 text-slate-500 font-mono text-xs">{log.ip}</td>
                            <td className="px-4 py-3">
                               <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold border
                                  ${log.severity === 'high' ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-900' :
                                    log.severity === 'medium' ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-900' :
                                    'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900'}`}>
                                  {log.status}
                               </span>
                            </td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>
       </div>
    </div>
  );
};

// 6. Settings View
const SettingsView = ({ isDarkMode, toggleTheme }: { isDarkMode: boolean, toggleTheme: () => void }) => {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 animate-fade-in">
       <h2 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white mb-6">System Configuration</h2>
       
       {/* User Profile Card */}
       <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 flex flex-col md:flex-row items-center gap-6">
         <div className="h-20 w-20 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 text-2xl font-bold border-4 border-white dark:border-slate-800 shadow-md">
            JD
         </div>
         <div className="flex-1 text-center md:text-left space-y-1">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">John Doe</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Super Administrator</p>
            <div className="flex items-center justify-center md:justify-start space-x-2 text-xs text-slate-400">
               <Mail size={12} />
               <span>admin@weblozy.com</span>
            </div>
         </div>
         <div className="flex space-x-3">
             <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg text-sm font-medium transition-colors">
                Edit Profile
             </button>
         </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Appearance & General */}
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
             <h3 className="text-base font-bold text-slate-800 dark:text-white mb-4 flex items-center">
                <Globe size={18} className="mr-2 text-blue-500" /> General Settings
             </h3>
             <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-950 rounded-lg">
                   <div className="flex items-center space-x-3">
                      {isDarkMode ? <Moon size={18} className="text-slate-500" /> : <Sun size={18} className="text-amber-500" />}
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Dark Mode</span>
                   </div>
                   <button 
                     onClick={toggleTheme}
                     className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out ${isDarkMode ? 'bg-blue-600' : 'bg-slate-300'}`}
                   >
                     <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform duration-200 ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`} />
                   </button>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-950 rounded-lg">
                   <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Language</span>
                   <select className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-sm p-1 text-slate-600 dark:text-slate-400">
                      <option>English (US)</option>
                      <option>Spanish</option>
                      <option>Hindi</option>
                   </select>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-950 rounded-lg">
                   <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Data Refresh Rate</span>
                   <select className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-sm p-1 text-slate-600 dark:text-slate-400">
                      <option>Real-time (3s)</option>
                      <option>10s</option>
                      <option>1m</option>
                   </select>
                </div>
             </div>
          </div>
          
          {/* Notifications */}
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
             <h3 className="text-base font-bold text-slate-800 dark:text-white mb-4 flex items-center">
                <Bell size={18} className="mr-2 text-amber-500" /> Notifications
             </h3>
             <div className="space-y-4">
                <div className="flex items-center justify-between">
                   <div>
                      <div className="text-sm font-medium text-slate-700 dark:text-slate-300">Critical Alerts</div>
                      <div className="text-xs text-slate-400">Device offline, battery critical</div>
                   </div>
                   <ToggleRight size={24} className="text-green-500" />
                </div>
                <div className="flex items-center justify-between">
                   <div>
                      <div className="text-sm font-medium text-slate-700 dark:text-slate-300">Daily Reports</div>
                      <div className="text-xs text-slate-400">Email summary at 08:00 AM</div>
                   </div>
                   <ToggleLeft size={24} className="text-slate-300 dark:text-slate-600" />
                </div>
                <div className="flex items-center justify-between">
                   <div>
                      <div className="text-sm font-medium text-slate-700 dark:text-slate-300">Maintenance Reminders</div>
                      <div className="text-xs text-slate-400">Upcoming scheduled maintenance</div>
                   </div>
                   <ToggleRight size={24} className="text-green-500" />
                </div>
             </div>
          </div>

           {/* Security */}
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
             <h3 className="text-base font-bold text-slate-800 dark:text-white mb-4 flex items-center">
                <ShieldCheck size={18} className="mr-2 text-green-500" /> Account Security
             </h3>
             <div className="space-y-4">
                <button className="w-full text-left flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-950 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors">
                   <div className="flex items-center space-x-3">
                      <Lock size={16} className="text-slate-500" />
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Change Password</span>
                   </div>
                   <ChevronRight size={16} className="text-slate-400" />
                </button>
                <button className="w-full text-left flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-950 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors">
                   <div className="flex items-center space-x-3">
                      <Smartphone size={16} className="text-slate-500" />
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Two-Factor Auth (2FA)</span>
                   </div>
                   <span className="text-xs font-bold text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400 px-2 py-0.5 rounded">ENABLED</span>
                </button>
             </div>
          </div>

           {/* System Info */}
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
             <h3 className="text-base font-bold text-slate-800 dark:text-white mb-4 flex items-center">
                <Server size={18} className="mr-2 text-purple-500" /> System Information
             </h3>
             <div className="space-y-2 text-sm">
                <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                   <span className="text-slate-500 dark:text-slate-400">Version</span>
                   <span className="font-mono text-slate-800 dark:text-slate-200">v2.4.1-stable</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 py-2">
                   <span className="text-slate-500 dark:text-slate-400">Build ID</span>
                   <span className="font-mono text-slate-800 dark:text-slate-200">20260128-RC2</span>
                </div>
                <div className="flex justify-between pt-2">
                   <span className="text-slate-500 dark:text-slate-400">Last Patch</span>
                   <span className="font-mono text-slate-800 dark:text-slate-200">Jan 15, 2026</span>
                </div>
                <div className="mt-4 pt-4">
                   <button className="flex items-center space-x-2 text-red-500 hover:text-red-600 text-sm font-medium">
                      <LogOut size={16} />
                      <span>Log Out Session</span>
                   </button>
                </div>
             </div>
          </div>
       </div>
    </div>
  )
}

// --- Main App Component ---

const App = () => {
  const [currentView, setCurrentView] = useState('overview');
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Real-time State
  const [devices, setDevices] = useState(initialDevices);
  const [districts, setDistricts] = useState(initialDistricts);
  const [globalLogs, setGlobalLogs] = useState<string[]>([]);

  // System Simulation
  useEffect(() => {
    const simulationInterval = setInterval(() => {
       // 1. Simulate Battery Drain & Charging
       setDevices(prevDevices => prevDevices.map(d => {
          if (d.status !== 'Online') return d;
          let newBattery = d.battery - (Math.random() > 0.8 ? 1 : 0);
          if (newBattery < 0) newBattery = 0;
          return { ...d, battery: newBattery };
       }));

       // 2. Simulate Random Connection Drops/Reconnects (Low probability)
       if (Math.random() > 0.95) {
          setDevices(prev => {
             const idx = Math.floor(Math.random() * prev.length);
             const device = prev[idx];
             const newStatus = device.status === 'Online' ? 'Offline' : 'Online';
             const newLog = `[System] ${device.id} is now ${newStatus.toUpperCase()}`;
             setGlobalLogs(prevLogs => [newLog, ...prevLogs.slice(0, 19)]);
             
             const newDevices = [...prev];
             newDevices[idx] = { ...device, status: newStatus as any };
             return newDevices;
          });
       }

       // 3. Update District Stats based on devices
       setDistricts(prevDistricts => prevDistricts.map(dist => {
          const districtDevices = devices.filter(d => d.district === dist.name);
          const total = districtDevices.length;
          // Initial load might not have updated mock data reflected in devices array yet if filtered incorrectly, 
          // but since we start with generated data in state, this should be fine.
          // Note: Mock data logic in generating devices already incremented totalUnits in the export, 
          // but we recalculate here for live consistency.
          const active = districtDevices.filter(d => d.status === 'Online').length;
          return { ...dist, activeUnits: active, offlineUnits: total - active, totalUnits: total };
       }));

    }, 3000);

    return () => clearInterval(simulationInterval);
  }, [devices]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const handleDeviceSelect = (id: string) => {
    setSelectedDeviceId(id);
    setCurrentView('device-detail');
  };

  const handleBack = () => {
    setSelectedDeviceId(null);
    setCurrentView('devices');
  };

  let content;
  let breadcrumbs = ['Monitoring', 'Live View'];

  switch(currentView) {
    case 'overview':
      content = <Overview setView={setCurrentView} devices={devices} globalLogs={globalLogs} />;
      breadcrumbs = ['Monitoring', 'Live Overview'];
      break;
    case 'regions':
      content = <Regions setView={setCurrentView} districts={districts} />;
      breadcrumbs = ['State View', 'District Dashboard'];
      break;
    case 'devices':
      content = <DeviceList setView={setCurrentView} onSelectDevice={handleDeviceSelect} devices={devices} />;
      breadcrumbs = ['District View', 'Device Registry'];
      break;
    case 'device-detail':
      content = <DeviceDetail deviceId={selectedDeviceId || ''} onBack={handleBack} devices={devices} />;
      breadcrumbs = ['Device Registry', 'Device Dashboard', selectedDeviceId || ''];
      break;
    case 'security':
      content = <Security />;
      breadcrumbs = ['System', 'Security Protocols'];
      break;
    case 'settings':
      content = <SettingsView isDarkMode={isDarkMode} toggleTheme={toggleTheme} />;
      breadcrumbs = ['System', 'Configuration'];
      break;
    default:
      content = <Overview setView={setCurrentView} devices={devices} globalLogs={globalLogs} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-sans transition-colors duration-300">
      <Sidebar 
        currentView={currentView === 'device-detail' ? 'devices' : currentView} 
        setView={setCurrentView} 
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        isOpen={isMobileMenuOpen}
        closeMobileMenu={closeMobileMenu}
      />
      <div className="flex-1 flex flex-col min-h-screen transition-all duration-300 ml-0 md:ml-20 lg:ml-64">
        <Header 
          title="Weblozy Dashboard" 
          breadcrumbs={breadcrumbs} 
          toggleMobileMenu={toggleMobileMenu} 
        />
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          {content}
        </main>
        <footer className="h-12 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between px-4 md:px-8 text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider transition-colors">
           <div>Weblozy – Secure Cloud</div>
           <div>Confidential</div>
        </footer>
      </div>
    </div>
  );
};

export default App;
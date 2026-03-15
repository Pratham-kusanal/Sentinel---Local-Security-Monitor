/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard, Shield, Key, Activity, FileCode, Network, FileText, 
  Menu, X, Bell, User, Search, Settings, HelpCircle, LogOut
} from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { LoginSimulator } from './components/LoginSimulator';
import { PasswordAnalyzer } from './components/PasswordAnalyzer';
import { LogMonitor } from './components/LogMonitor';
import { FileIntegrity } from './components/FileIntegrity';
import { PortScanner } from './components/PortScanner';
import { ReportGenerator } from './components/ReportGenerator';

type Tab = 'dashboard' | 'login' | 'password' | 'logs' | 'files' | 'ports' | 'report';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'login', label: 'Login Simulator', icon: <Shield className="w-4 h-4" /> },
    { id: 'password', label: 'Password Analyzer', icon: <Key className="w-4 h-4" /> },
    { id: 'logs', label: 'Log Monitor', icon: <Activity className="w-4 h-4" /> },
    { id: 'files', label: 'File Integrity', icon: <FileCode className="w-4 h-4" /> },
    { id: 'ports', label: 'Port Scanner', icon: <Network className="w-4 h-4" /> },
    { id: 'report', label: 'Report Generator', icon: <FileText className="w-4 h-4" /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'login': return <LoginSimulator />;
      case 'password': return <PasswordAnalyzer />;
      case 'logs': return <LogMonitor />;
      case 'files': return <FileIntegrity />;
      case 'ports': return <PortScanner />;
      case 'report': return <ReportGenerator />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex text-zinc-900 font-sans">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-zinc-200 transition-transform duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center gap-3 border-b border-zinc-100">
            <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center text-white">
              <Shield className="w-5 h-5" />
            </div>
            <h1 className="font-bold text-lg tracking-tight">Sentinel</h1>
          </div>

          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            <p className="px-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Main Menu</p>
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as Tab)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === item.id 
                    ? 'bg-zinc-900 text-white shadow-md shadow-zinc-200' 
                    : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-zinc-100 space-y-1">
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 rounded-lg transition-colors">
              <Settings className="w-4 h-4" />
              Settings
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 rounded-lg transition-colors">
              <HelpCircle className="w-4 h-4" />
              Help Center
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-rose-500 hover:bg-rose-50 rounded-lg transition-colors mt-2">
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-zinc-200 flex items-center justify-between px-6 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 hover:bg-zinc-100 rounded-lg text-zinc-500"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-zinc-100 rounded-lg text-zinc-400 focus-within:text-zinc-600 transition-colors">
              <Search className="w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search security data..." 
                className="bg-transparent border-none outline-none text-sm w-64 text-zinc-900 placeholder:text-zinc-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-zinc-100 rounded-full text-zinc-500 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-zinc-200 mx-1"></div>
            <div className="flex items-center gap-3 pl-1">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-zinc-900">Security Intern</p>
                <p className="text-[10px] text-zinc-500">Evaluation Mode</p>
              </div>
              <div className="w-9 h-9 bg-zinc-100 rounded-full flex items-center justify-center text-zinc-600 border border-zinc-200">
                <User className="w-5 h-5" />
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-zinc-900 tracking-tight">
                {menuItems.find(i => i.id === activeTab)?.label}
              </h2>
              <p className="text-sm text-zinc-500 mt-1">
                {activeTab === 'dashboard' ? 'Real-time security monitoring and threat detection overview.' : 
                 activeTab === 'login' ? 'Simulate and test authentication security and brute-force protection.' :
                 activeTab === 'password' ? 'Analyze password complexity and identify weak credentials.' :
                 activeTab === 'logs' ? 'Audit and monitor system logs for suspicious activity.' :
                 activeTab === 'files' ? 'Monitor critical system files for unauthorized modifications.' :
                 activeTab === 'ports' ? 'Identify open network ports and potential entry points.' :
                 'Generate comprehensive security audit reports for stakeholders.'}
              </p>
            </div>

            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}

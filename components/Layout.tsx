
import React from 'react';
import { AppTab } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', icon: 'fa-chart-line', label: 'Dashboard' },
    { id: 'summaries', icon: 'fa-book', label: 'Resumos' },
    { id: 'quiz', icon: 'fa-pencil-alt', label: 'Simulados' },
    { id: 'history', icon: 'fa-history', label: 'Histórico' },
    { id: 'certificates', icon: 'fa-certificate', label: 'Certificados' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Mobile Nav */}
      <nav className="md:hidden bg-white border-b border-purple-100 p-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-2xl font-black text-purple-700 flex items-center gap-2">
          <i className="fas fa-landmark"></i>
          BIMAAN
        </h1>
        <button className="text-purple-600"><i className="fas fa-bars text-xl"></i></button>
      </nav>

      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-purple-100 h-screen sticky top-0">
        <div className="p-8">
          <h1 className="text-3xl font-black text-purple-700 flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <i className="fas fa-landmark text-2xl"></i>
              <span>BIMAAN</span>
            </div>
            <span className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-bold">Expert Finance</span>
          </h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as AppTab)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-200'
                  : 'text-slate-600 hover:bg-purple-50 hover:text-purple-600'
              }`}
            >
              <i className={`fas ${item.icon} w-5`}></i>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-100">
          <div className="bg-purple-50 p-4 rounded-xl">
            <p className="text-xs text-purple-600 font-bold mb-1 uppercase tracking-wider">Status do Plano</p>
            <p className="text-sm font-semibold text-slate-800">Premium ANBIMA</p>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-purple-100 flex justify-around p-3 z-50">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as AppTab)}
            className={`flex flex-col items-center gap-1 ${
              activeTab === item.id ? 'text-purple-600' : 'text-slate-400'
            }`}
          >
            <i className={`fas ${item.icon}`}></i>
            <span className="text-[10px] uppercase font-bold">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 mb-20 md:mb-0">
        {children}
      </main>
    </div>
  );
};

export default Layout;

import React, { ReactNode } from 'react';
import Sidebar from './Sidebar';

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
  actions?: ReactNode;
}

export default function DashboardLayout({ children, title, actions }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="ml-64 flex-1">
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl">{title}</h1>
            {actions && <div>{actions}</div>}
          </div>
        </div>
        <div className="p-8">
          {children}
        </div>
      </div>
    </div>
  );
}

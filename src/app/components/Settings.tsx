import React from 'react';
import DashboardLayout from './DashboardLayout';
import { Settings as SettingsIcon } from 'lucide-react';

export default function Settings() {
  return (
    <DashboardLayout title="設定">
      <div className="bg-white rounded-lg shadow p-12 text-center">
        <div className="mx-auto w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <SettingsIcon className="text-gray-400" size={40} />
        </div>
        <h2 className="text-2xl mb-4 text-gray-800">システム設定</h2>
        <p className="text-gray-600">
          この機能は現在準備中です
        </p>
      </div>
    </DashboardLayout>
  );
}

import React, { useEffect } from 'react';
import DashboardLayout from './DashboardLayout';
import { Users, Scan, Gift, TrendingUp } from 'lucide-react';
import AdminAnalytics from './AdminAnalytics';

export default function Dashboard() {
  const navigate = useNavigate();

  // Suppress Recharts duplicate key warnings (known library issue)
  useEffect(() => {
    const originalError = console.error;
    console.error = (...args) => {
      if (
        typeof args[0] === 'string' &&
        args[0].includes('Encountered two children with the same key')
      ) {
        return;
      }
      originalError.call(console, ...args);
    };

    return () => {
      console.error = originalError;
    };
  }, []);

  // KPIデータ
  const kpis = [
    { label: 'DAU', value: '12,500人', icon: Users, color: 'bg-blue-500', change: '+12.5%' },
    { label: '総スキャン数', value: '45,000回', icon: Scan, color: 'bg-green-500', change: '+8.2%' },
    { label: 'ポイント交換数', value: '3,200pt', icon: Gift, color: 'bg-purple-500', change: '+15.3%' },
    { label: '新規登録', value: '850人', icon: TrendingUp, color: 'bg-orange-500', change: '+22.1%' },
  ];

  // 最近のアクティビティデータ
  const recentActivities = [
    { id: 1, user: 'user_8521', action: '商品スキャン', product: 'プレミアムシャンプー', time: '2分前' },
    { id: 2, user: 'user_7834', action: 'ポイント交換', product: '限定グッズA', time: '5分前' },
    { id: 3, user: 'user_9012', action: '新規登録', product: '-', time: '12分前' },
    { id: 4, user: 'user_6543', action: '商品スキャン', product: 'ヘアワックス', time: '18分前' },
    { id: 5, user: 'user_5432', action: 'レベルアップ', product: 'Lv.5達成', time: '25分前' },
  ];

  return (
    <>
      <DashboardLayout 
        title="ダッシュボード"
      >
        {/* KPIカード */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpis.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`${kpi.color} p-3 rounded-lg`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <span className="text-sm text-green-600">{kpi.change}</span>
                </div>
                <div className="text-gray-600 text-sm mb-1">{kpi.label}</div>
                <div className="text-2xl">{kpi.value}</div>
              </div>
            );
          })}
        </div>

        {/* 管理者分析グラフ */}
        <div className="mb-8">
          <AdminAnalytics />
        </div>

        {/* 最近のアクティビティ */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg">最近のアクティビティ</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">ユーザーID</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">アクション</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">詳細</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">時刻</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentActivities.map((activity) => (
                  <tr key={activity.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{activity.user}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{activity.action}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{activity.product}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{activity.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}
import React, { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import { Search, Filter, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';

export default function UserManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFreezeDialogOpen, setIsFreezeDialogOpen] = useState(false);
  const [isUnfreezeDialogOpen, setIsUnfreezeDialogOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const navigate = useNavigate();

  // ユーザーデータ
  const [users, setUsers] = useState([
    { id: 'user_8521', nickname: 'タケシ', streak: 12, lastLogin: '2024-12-14 09:23', status: 'active' },
    { id: 'user_7834', nickname: 'ケンジ', streak: 8, lastLogin: '2024-12-14 08:45', status: 'active' },
    { id: 'user_9012', nickname: 'ユウキ', streak: 15, lastLogin: '2024-12-13 22:10', status: 'active' },
    { id: 'user_6543', nickname: 'マサル', streak: 5, lastLogin: '2024-12-13 18:32', status: 'active' },
    { id: 'user_5432', nickname: 'ヒロシ', streak: 20, lastLogin: '2024-12-12 14:56', status: 'active' },
    { id: 'user_4321', nickname: 'ダイキ', streak: 0, lastLogin: '2024-12-10 11:20', status: 'suspended' },
    { id: 'user_3210', nickname: 'シンジ', streak: 10, lastLogin: '2024-12-14 07:15', status: 'active' },
    { id: 'user_2109', nickname: 'コウジ', streak: 7, lastLogin: '2024-12-13 20:45', status: 'active' },
  ]);

  const filteredUsers = users.filter(user => 
    user.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.nickname.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleFreezeClick = (userId: string) => {
    setSelectedUserId(userId);
    setIsFreezeDialogOpen(true);
  };

  const handleUnfreezeClick = (userId: string) => {
    setSelectedUserId(userId);
    setIsUnfreezeDialogOpen(true);
  };

  const handleFreezeConfirm = () => {
    if (selectedUserId) {
      setUsers(users.map(user => 
        user.id === selectedUserId ? { ...user, status: 'suspended' } : user
      ));
    }
    setIsFreezeDialogOpen(false);
    setSelectedUserId(null);
  };

  const handleUnfreezeConfirm = () => {
    if (selectedUserId) {
      setUsers(users.map(user => 
        user.id === selectedUserId ? { ...user, status: 'active' } : user
      ));
    }
    setIsUnfreezeDialogOpen(false);
    setSelectedUserId(null);
  };

  const selectedUser = users.find(user => user.id === selectedUserId);

  return (
    <>
      <DashboardLayout 
        title="ユーザー一覧"
        actions={
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter size={18} />
              フィルター
              <ChevronDown size={16} />
            </button>
          </div>
        }
      >
        {/* 検索バー */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="ユーザーIDまたはニックネームで検索..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* データテーブル */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">ユーザーID</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">ニックネーム</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">現在のストリーク</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">最終ログイン日時</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">ステータス</th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">アクション</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{user.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{user.nickname}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-100 text-orange-800 text-sm font-medium">
                      🔥 {user.streak}日
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.lastLogin}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {user.status === 'active' ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs bg-green-100 text-green-800">
                        利用中
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs bg-red-100 text-red-800">
                        凍結
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button 
                      onClick={() => navigate(`/users/${user.id}`)}
                      className="text-cyan-600 hover:text-cyan-800 mr-4"
                    >
                      詳細
                    </button>
                    {user.status === 'active' ? (
                      <button 
                        onClick={() => handleFreezeClick(user.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        アカウント凍結
                      </button>
                    ) : (
                      <button 
                        onClick={() => handleUnfreezeClick(user.id)}
                        className="text-green-600 hover:text-green-800"
                      >
                        凍結解除
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ページネーション */}
        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            全 {users.length} 件中 {filteredUsers.length} 件を表示
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              前へ
            </button>
            <button className="px-4 py-2 bg-cyan-500 text-white rounded-lg">
              1
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              2
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              3
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              次へ
            </button>
          </div>
        </div>
      </DashboardLayout>

      {/* アカウント凍結確認ダイアログ */}
      <AlertDialog open={isFreezeDialogOpen} onOpenChange={setIsFreezeDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>アカウント凍結の確認</AlertDialogTitle>
            <AlertDialogDescription>
              本当に凍結処理を実行しますか？
              {selectedUser && (
                <div className="mt-2 text-sm">
                  <div>ユーザーID: <span className="font-semibold">{selectedUser.id}</span></div>
                  <div>ニックネーム: <span className="font-semibold">{selectedUser.nickname}</span></div>
                </div>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setIsFreezeDialogOpen(false)}>
              キャンセル
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleFreezeConfirm}>
              凍結する
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* 凍結解除確認ダイアログ */}
      <AlertDialog open={isUnfreezeDialogOpen} onOpenChange={setIsUnfreezeDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>凍結解除の確認</AlertDialogTitle>
            <AlertDialogDescription>
              このアカウントの凍結を解除しますか？
              {selectedUser && (
                <div className="mt-2 text-sm">
                  <div>ユーザーID: <span className="font-semibold">{selectedUser.id}</span></div>
                  <div>ニックネーム: <span className="font-semibold">{selectedUser.nickname}</span></div>
                </div>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setIsUnfreezeDialogOpen(false)}>
              キャンセル
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleUnfreezeConfirm}>
              解除する
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
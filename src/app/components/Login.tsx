import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, User, AlertCircle } from 'lucide-react';
import { UserType } from '../contexts/AuthContext';

interface LoginProps {
  onLogin: (userType: UserType, user: any) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(false); // エラー表示をリセット

    try {
      // 1. バックエンドサーバーに「メールアドレス」と「パスワード」を送る
      const response = await fetch('http://localhost:4000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: userId, // email を username に変更！
          password: password,
        }),
      });

      const data: any = await response.json();

      if (response.ok) {
        // 2. ログイン成功！
        console.log('ログイン成功！', data.user);

        // ユーザーの権限（role）によって飛ばす画面を変える
        if (data.user.role === 'admin') {
          onLogin('admin', data.user); // 変更: ユーザー情報を渡す
          navigate('/dashboard');
        } else {
          onLogin('user', data.user); // 変更: ユーザー情報を渡す
          navigate('/mobile');
        }
      } else {
        // 3. ログイン失敗（パスワード間違いなど）
        console.error('ログイン失敗:', data.error);
        setLoginError(true);
      }
    } catch (error) {
      console.error('通信エラー:', error);
      setLoginError(true);
    }
  };

  return (
    <div className="flex h-screen">
      {/* 左側:イメージエリア */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-cyan-500 to-blue-600">
        <img
          src="https://images.unsplash.com/photo-1652212976547-16d7e2841b8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwYWJzdHJhY3QlMjBibHVlfGVufDF8fHx8MTc2NTcwOTg3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Technology background"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white text-center">
            <div className="text-6xl mb-4">RE+MENS</div>
            <div className="text-xl opacity-90">美容プロトコルシステム</div>
          </div>
        </div>
      </div>

      {/* 右側：ログインフォーム */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white px-8">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <h1 className="text-3xl mb-2">ログイン</h1>
            <p className="text-gray-600">RE+MENS システムへようこそ</p>
          </div>

          {/* エラーメッセージ */}
          {loginError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-3">
                <AlertCircle className="text-red-500 flex-shrink-0" size={20} />
                <p className="text-red-800 text-sm">
                  IDまたはパスワードが正しくありません
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="userId"
                className="block text-sm mb-2 text-gray-700"
              >
                ユーザーID
              </label>
              <div className="relative">
                <User
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  id="userId"
                  type="text"
                  value={userId}
                  onChange={(e) => {
                    setUserId(e.target.value);
                    setLoginError(false);
                  }}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                    loginError
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 focus:ring-cyan-500 focus:border-transparent'
                  }`}
                  placeholder="admin または user_xxxx"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm mb-2 text-gray-700"
              >
                パスワード
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setLoginError(false);
                  }}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                    loginError
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 focus:ring-cyan-500 focus:border-transparent'
                  }`}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-lg transition-colors"
            >
              ログイン
            </button>
          </form>

          {loginError && (
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">
                デモ用: 管理者「admin」/
                ユーザー「user_8521」、パスワード「password」
              </p>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600 text-center mb-6">
              💡 管理者はPC画面、ユーザーはスマホ画面で表示されます
            </p>
            {/*
            <p className="text-sm text-gray-600 text-center">
              アカウントをお持ちでないですか？{' '}
              <Link
                to="/register"
                className="text-cyan-500 hover:text-cyan-600 font-semibold transition-colors"
              >
                新規登録はこちら
              </Link>
            </p>
            */}
          </div>
        </div>
      </div>
    </div>
  );
}

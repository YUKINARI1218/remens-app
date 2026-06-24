import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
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

export default function ProductList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // ダミーの商品データ
  const products = [
    {
      id: 'PRD-0001',
      name: 'プレミアムシャンプー',
      brand: 'RE+MENS',
      image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=200&h=200&fit=crop',
      registeredDate: '2024-11-20',
      status: 'active',
    },
    {
      id: 'PRD-0002',
      name: 'ヘアトリートメント',
      brand: 'RE+MENS',
      image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=200&h=200&fit=crop',
      registeredDate: '2024-11-18',
      status: 'active',
    },
    {
      id: 'PRD-0003',
      name: 'ボディソープ',
      brand: 'メンズケア',
      image: 'https://images.unsplash.com/photo-1585128792739-97e4b2e6e1f6?w=200&h=200&fit=crop',
      registeredDate: '2024-11-15',
      status: 'active',
    },
    {
      id: 'PRD-0004',
      name: 'ヘアワックス スタイリング',
      brand: 'スタイルプロ',
      image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=200&h=200&fit=crop',
      registeredDate: '2024-11-12',
      status: 'inactive',
    },
    {
      id: 'PRD-0005',
      name: 'フェイスウォッシュ',
      brand: 'RE+MENS',
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=200&h=200&fit=crop',
      registeredDate: '2024-11-10',
      status: 'active',
    },
    {
      id: 'PRD-0006',
      name: 'スカルプケアローション',
      brand: 'ヘアケアラボ',
      image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=200&h=200&fit=crop',
      registeredDate: '2024-11-08',
      status: 'active',
    },
    {
      id: 'PRD-0007',
      name: 'オールインワンジェル',
      brand: 'メンズケア',
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&h=200&fit=crop',
      registeredDate: '2024-11-05',
      status: 'active',
    },
    {
      id: 'PRD-0008',
      name: 'ボディクリーム',
      brand: 'スキンラボ',
      image: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=200&h=200&fit=crop',
      registeredDate: '2024-10-28',
      status: 'inactive',
    },
  ];

  const filteredProducts = products.filter(product => 
    product.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string) => {
    setSelectedProductId(id);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    alert(`商品 ${selectedProductId} を削除しました`);
    setIsDeleteDialogOpen(false);
    setSelectedProductId(null);
  };

  return (
    <>
    <DashboardLayout 
      title="登録済み商品一覧"
      actions={
        <button
          onClick={() => navigate('/products/new')}
          className="flex items-center gap-2 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600"
        >
          <Plus size={18} />
          新規登録
        </button>
      }
    >
      {/* 検索バー */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="商品ID、商品名、メーカー名で検索..."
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
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">商品画像</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">商品ID</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">商品名</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">メーカー名</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">登録日</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">ステータス</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">操作</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {product.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{product.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {product.brand}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {product.registeredDate}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {product.status === 'active' ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs bg-green-100 text-green-800">
                      有効
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs bg-gray-100 text-gray-800">
                      無効
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => navigate(`/products/${product.id}/edit`)}
                      className="p-2 text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors"
                      title="編集"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(product.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="削除"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 統計情報 */}
      <div className="mt-6 flex items-center justify-between">
        <div className="text-sm text-gray-600">
          全 {products.length} 件中 {filteredProducts.length} 件を表示（有効: {products.filter(p => p.status === 'active').length}件、無効: {products.filter(p => p.status === 'inactive').length}件）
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
            次へ
          </button>
        </div>
      </div>
    </DashboardLayout>

    {/* 削除確認ダイアログ */}
    <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>商品削除の確認</AlertDialogTitle>
          <AlertDialogDescription>
            本当にこの商品を削除しますか？
            {selectedProductId && (
              <div className="mt-2 text-sm">
                <div>商品ID: <span className="font-semibold">{selectedProductId}</span></div>
                <div className="text-gray-600">この操作は取り消せません。</div>
              </div>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>キャンセル</AlertDialogCancel>
          <AlertDialogAction 
            onClick={confirmDelete}
            className="bg-red-500 hover:bg-red-600"
          >
            削除する
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    </>
  );
}
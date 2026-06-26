# RE+MENS Backend API

ポイント付与・特典交換・ランク判定を担うバックエンドAPI。
仕様は確定版定義書（PDF）が最終決定版です。本実装は PDF の数値・ルールを
[`app/rules.py`](app/rules.py) に単一の真実として集約しています。

## 技術スタック

- Python 3 / Flask 3（アプリケーションファクトリ構成）
- SQLAlchemy + Flask-Migrate（開発=SQLite / 本番=MySQL を環境変数で切替）
- JWT 認証（Flask-JWT-Extended）
- pytest（Postman テスト観点をカバー）

## セットアップ

```bash
cd backend
python -m venv .venv
.venv/Scripts/activate        # Windows (PowerShell: .venv\Scripts\Activate.ps1)
pip install -r requirements.txt

cp .env.example .env          # 必要に応じて SECRET_KEY / DATABASE_URL を編集

flask --app wsgi init-db      # テーブル作成（SQLite。本番は migrate を使用）
flask --app wsgi seed         # 特典カタログ・サンプル商品・demoユーザー投入
flask --app wsgi run          # http://localhost:5000
```

デモユーザー: `username=demo` / `password=password`（初期 1,200pt）

### 本番（MySQL）

`.env` の `DATABASE_URL` を MySQL 接続文字列にし、マイグレーションで反映:

```bash
flask --app wsgi db init      # 初回のみ
flask --app wsgi db migrate -m "init"
flask --app wsgi db upgrade
```

## 月次バッチ（ランク判定）

毎月1日 0:00 JST に実行する想定。cron 等から:

```bash
flask --app wsgi rank-judge
```

`current_streak`（継続達成日数）からランクを判定し `users.user_rank` を更新します。

## 主要エンドポイント

すべて `Authorization: Bearer <token>` が必要（auth を除く）。

| メソッド | パス | 内容 |
|---|---|---|
| POST | `/api/auth/login` | ユーザーログイン → アクセストークン |
| POST | `/api/auth/register` | デモ用ユーザー登録 |
| POST | `/api/auth/admin/login` | 管理者ログイン |
| GET  | `/api/me` | ポイント・ランク・ストリーク・イベントまでの日数 |
| GET  | `/api/me/transactions` | ポイント増減履歴 |
| GET  | `/api/me/items` | 交換済み特典一覧 |
| POST | `/api/scan` | ① QRスキャン: 50pt（1日1回）`{qr_code_hash}` |
| POST | `/api/videos/{id}/view` | ② 動画視聴: 10pt（1日1回） |
| POST | `/api/habit-logs` | ③ 習慣化ログ: 20pt（1日1回） |
| GET  | `/api/videos` `/api/products` | カタログ取得 |
| GET  | `/api/rewards` | 特典一覧（交換可否付き） |
| POST | `/api/rewards/{id}/exchange` | ④ ポイント交換（同一トランザクション） |

### ルールの実装ポイント

- **1日1回**: `point_transactions` を JST のカレンダー日（0:00 JST境界）で判定。
- **ランク倍率**: `base × 倍率(1.0/1.2/1.5)` を **切り捨て**（システム全体一律）。
- **交換**: 残高減算 → 特典付与を **同一トランザクション**で実行、失敗時ロールバック。
  デジタルは重複交換不可。体験型は掛け捨て（落選時返還なし）。
- **排他制御**: ポイント変動・ランク判定時にユーザー行を `SELECT ... FOR UPDATE` でロック
  （SQLite では no-op、MySQL で有効）。

## エラー形式

```json
{ "error": { "code": "daily_limit_reached", "message": "..." } }
```

主なコード: `daily_limit_reached`(409) / `insufficient_points`(409) /
`already_owned`(409) / `rank_not_met`(403) / `not_found`(404) / `unauthorized`(401)

## テスト

```bash
pytest -q
```

QRスキャンの正常系/同日2回目の異常系、動画10pt、習慣ログ20pt+DB記録、
シルバー倍率の切り捨て、交換の残高減算/残高不足/重複制限、ランク閾値を検証します。

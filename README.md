# Media Shelf

読書と映画を管理できるWebアプリケーション。ユーザーごとに本や映画を登録し、星評価やレビューを記録できます。

## 機能

- ユーザー登録・ログイン（JWT認証）
- 本の管理（タイトル、著者、星評価、レビュー）
- 映画の管理（タイトル、監督、公開年、星評価、レビュー）
- タブ切替による本/映画の表示
- ソート機能（タイトル、評価、追加日など）
- ユーザーごとのデータ分離

## 技術スタック

| 領域 | 技術 |
|------|------|
| Frontend | React 19, Vite |
| Backend | Node.js, Express 5 |
| Database | SQLite (sql.js) |
| 認証 | JWT, bcryptjs |

## セットアップ

### 必要環境

- Node.js 18以上

### インストール

```bash
git clone <repository-url>
cd media-shelf

# サーバー
cd server
npm install
cp .env.example .env  # 環境変数を設定
cd ..

# クライアント
cd client
npm install
```

### 環境変数

`server/.env` に以下を設定:

```
JWT_SECRET=your-secret-key
PORT=3001
CORS_ORIGIN=http://localhost:5173
```

### 起動

```bash
# ターミナル1: サーバー
cd server
npm run dev

# ターミナル2: クライアント
cd client
npm run dev
```

ブラウザで http://localhost:5173 にアクセス。

## API

### 認証

| メソッド | パス | 説明 |
|----------|------|------|
| POST | `/api/auth/register` | ユーザー登録 |
| POST | `/api/auth/login` | ログイン |

### 書籍（認証必須）

| メソッド | パス | 説明 |
|----------|------|------|
| GET | `/api/books` | 一覧取得 |
| POST | `/api/books` | 追加 |
| PUT | `/api/books/:id` | 更新 |
| DELETE | `/api/books/:id` | 削除 |

### 映画（認証必須）

| メソッド | パス | 説明 |
|----------|------|------|
| GET | `/api/movies` | 一覧取得 |
| POST | `/api/movies` | 追加 |
| PUT | `/api/movies/:id` | 更新 |
| DELETE | `/api/movies/:id` | 削除 |

## プロジェクト構成

```
media-shelf/
├── client/          # React フロントエンド
│   └── src/
│       ├── api/         # API通信
│       ├── components/  # UIコンポーネント
│       ├── hooks/       # カスタムフック
│       └── styles/      # CSS
└── server/          # Express バックエンド
    ├── db/              # DB初期化・スキーマ
    ├── middleware/       # 認証ミドルウェア
    └── routes/          # APIルート
```

## ライセンス

MIT

# Docker セットアップガイド

## 概要
本プロジェクトでは開発環境と本番環境で異なるDockerfileを使用しています。

## ファイル構成
```
frontend/
├── Dockerfile              # 開発用
├── Dockerfile.prod         # 本番用
├── docker-compose.yml      # 開発用
├── docker-compose.prod.yml # 本番用
└── nginx.conf             # 本番用Nginx設定
```

## 開発環境での使用方法

### 1. コンテナの起動
```bash
cd frontend
docker-compose up --build
```

### 2. アクセス
- ブラウザで http://localhost:3000 にアクセス
- ホットリロードが有効になっています

### 3. コンテナの停止
```bash
docker-compose down
```

## 本番環境での使用方法

### 1. 本番用イメージのビルド
```bash
cd frontend
docker build -f Dockerfile.prod -t keiba-frontend:prod .
```

### 2. 本番用コンテナの起動
```bash
docker-compose -f docker-compose.prod.yml up --build
```

### 3. アクセス
- ブラウザで http://localhost にアクセス

## Docker設定の詳細

### 開発環境（Dockerfile）
- Node.js 22 Alpine
- npm install（devDependenciesも含む）
- ボリュームマウントでホットリロード対応
- ポート5173で開発サーバー起動

### 本番環境（Dockerfile.prod）
- マルチステージビルド
  - Stage 1: Node.js 22でビルド
  - Stage 2: Nginx AlpineでHTML配信
- 最小限のイメージサイズ
- ポート80でNginx起動

## トラブルシューティング

### ポートが使用中の場合
```bash
# 使用中のポートを確認
lsof -i :3000
lsof -i :80

# プロセスを終了
kill -9 <PID>
```

### コンテナが起動しない場合
```bash
# ログを確認
docker-compose logs frontend

# イメージを再ビルド
docker-compose up --build --force-recreate
```

### 依存関係エラーの場合
```bash
# ボリュームを削除して再作成
docker-compose down -v
docker-compose up --build
```
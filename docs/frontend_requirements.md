# 競馬予測アプリ フロントエンド要件定義書

## 1. 概要

### 1.1 プロジェクト概要
- **目的**: 競馬AI予想結果を表示するReactアプリ
- **ユーザー**: 競馬ファン（馬券購入参考）
- **開発方針**: ダミーデータで動作するフロントエンドアプリを作成

### 1.2 技術スタック
- **Framework**: React + TypeScript
- **Build Tool**: Vite
- **Styling**: CSS Modules or Styled Components
- **Chart**: Recharts
- **レスポンシブ**: スマホ対応必須
- **開発環境**: Docker（ローカル環境を汚さない）

## 2. 画面設計

### 2.1 画面構成
1. **HomePage** - メイン画面（レース一覧 + 分析）
2. **RaceDetailPage** - レース詳細画面

### 2.2 メイン画面レイアウト（スマホ優先）

```
┌─────────────────────────┐
│ 🏇 競馬AI予想           │
├─────────────────────────┤
│ 📅 2025年8月8日(金)      │
├─────────────────────────┤
│ 🏟️ 東京 第8R 14:40     │
│ ⭐ 推奨あり              │
│ 予想対象: 12頭           │
│              [詳細 >]   │
├─────────────────────────┤
│ 🏟️ 京都 第9R 15:15     │
│ 予想対象: 16頭           │
│              [詳細 >]   │
├─────────────────────────┤
│ 📈 収支シミュレーション    │
│ ┌─────────────────────┐ │
│ │    折れ線グラフ       │ │
│ │   ／￣￣＼           │ │
│ │  ／      ＼          │ │
│ └─────────────────────┘ │
├─────────────────────────┤
│ 🎯 予想精度分析          │
│ ┌─────────────────────┐ │
│ │確率範囲│馬数│的中率  │ │
│ │0.6-0.7│125 │65.6%  │ │
│ │0.5-0.6│224 │62.5%  │ │
│ │0.4-0.5│392 │50.3%  │ │
│ └─────────────────────┘ │
└─────────────────────────┘
```

### 2.3 レース詳細画面レイアウト

```
┌─────────────────────────┐
│ ← 東京 第8R             │
│ 1600m 芝 14:40          │
├─────────────────────────┤
│馬番│馬名      │複勝確率 │
├─────────────────────────┤
│ 1 │ディバイン...│ 8.7%  │
│ 2 │ジーティー...│ 5.9%  │
│ 3 │テキーラワ...│ 4.7%  │
│ 4 │⭐ラヴスコール│39.9% │
│ 5 │エールトゥ...│32.2% │
│ 6 │ウインラグ...│10.7% │
│ 7 │キョウエイ...│ 7.0% │
│ 8 │アンタノバ...│ 4.8% │
│ 9 │⭐エフォートレス│66.6%│
│10 │ハクサンイ...│41.4% │
│11 │エルプロフ...│ 8.7% │
│12 │ロジカルワ...│40.0% │
└─────────────────────────┘
```

## 3. コンポーネント設計

### 3.1 コンポーネント構成
```
src/
├── components/
│   ├── HomePage/
│   │   ├── HomePage.tsx
│   │   ├── ProfitChart.tsx      # 収支グラフ
│   │   ├── AccuracyTable.tsx    # 精度分析表
│   │   └── RaceList.tsx         # レース一覧
│   ├── RaceDetailPage/
│   │   ├── RaceDetailPage.tsx
│   │   ├── RaceInfo.tsx         # レース情報
│   │   └── PredictionTable.tsx  # 予測結果表
│   └── common/
│       ├── Header.tsx
│       └── Loading.tsx
├── data/
│   └── mockData.ts              # ダミーデータ
├── types/
│   └── index.ts                 # TypeScript型定義
└── App.tsx
```

### 3.2 主要コンポーネント仕様

#### HomePage
- **RaceList**: 今日のレース一覧（最優先表示）
- **ProfitChart**: 収支の折れ線グラフ（Recharts使用）
- **AccuracyTable**: 予想精度分析テーブル

#### RaceDetailPage  
- **RaceInfo**: レース基本情報表示
- **PredictionTable**: 馬番順の予測結果（推奨マーク付き）

## 4. データ構造

### 4.1 TypeScript型定義

```typescript
// 基本型
export interface Race {
  raceId: string;
  venue: string;           // 開催場
  raceNumber: number;      // 第何レース
  raceTime: string;        // "14:40"
  distance: number;        // 距離
  surface: "芝" | "ダート"; // 馬場
  horseCount: number;      // 出走頭数
  hasRecommendation: boolean; // 推奨馬ありフラグ
}

export interface Prediction {
  horseNumber: number;     // 馬番
  horseName: string;       // 馬名
  placeProbability: number; // 複勝確率（0.0-1.0）
  isRecommended: boolean;  // 推奨フラグ
}

export interface RaceDetail {
  raceInfo: Race;
  predictions: Prediction[];
}

// 分析データ
export interface ProfitData {
  date: string;           // "2025-07-01"
  cumulativeProfit: number; // 累積収支
}

export interface AccuracyData {
  range: string;          // "0.6-0.7"
  totalHorses: number;    // 対象馬数
  hitHorses: number;      // 的中馬数
  accuracy: number;       // 的中率（0.0-1.0）
}
```

### 4.2 ダミーデータ例

```typescript
// レース一覧ダミーデータ
export const mockRaces: Race[] = [
  {
    raceId: "202508081201",
    venue: "東京",
    raceNumber: 8,
    raceTime: "14:40",
    distance: 1600,
    surface: "芝",
    horseCount: 12,
    hasRecommendation: true
  },
  {
    raceId: "202508081202", 
    venue: "京都",
    raceNumber: 9,
    raceTime: "15:15",
    distance: 2000,
    surface: "芝", 
    horseCount: 16,
    hasRecommendation: false
  }
];

// レース詳細ダミーデータ
export const mockRaceDetail: RaceDetail = {
  raceInfo: {
    raceId: "202508081201",
    venue: "東京",
    raceNumber: 8,
    raceTime: "14:40", 
    distance: 1600,
    surface: "芝",
    horseCount: 12,
    hasRecommendation: true
  },
  predictions: [
    { horseNumber: 1, horseName: "ディバイングレース", placeProbability: 0.087, isRecommended: false },
    { horseNumber: 2, horseName: "ジーティームテキ", placeProbability: 0.059, isRecommended: false },
    { horseNumber: 3, horseName: "テキーラワルツ", placeProbability: 0.047, isRecommended: false },
    { horseNumber: 4, horseName: "ラヴスコール", placeProbability: 0.399, isRecommended: true },
    { horseNumber: 5, horseName: "エールトゥヘヴン", placeProbability: 0.322, isRecommended: false },
    { horseNumber: 6, horseName: "ウインラグラス", placeProbability: 0.107, isRecommended: false },
    { horseNumber: 7, horseName: "キョウエイカンセ", placeProbability: 0.070, isRecommended: false },
    { horseNumber: 8, horseName: "アンタノバラード", placeProbability: 0.048, isRecommended: false },
    { horseNumber: 9, horseName: "エフォートレス", placeProbability: 0.666, isRecommended: true },
    { horseNumber: 10, horseName: "ハクサンイーグル", placeProbability: 0.414, isRecommended: false },
    { horseNumber: 11, horseName: "エルプロフェッサー", placeProbability: 0.087, isRecommended: false },
    { horseNumber: 12, horseName: "ロジカルワーズ", placeProbability: 0.400, isRecommended: false }
  ]
};

// 収支シミュレーションダミーデータ
export const mockProfitData: ProfitData[] = [
  { date: "2025-07-01", cumulativeProfit: 0 },
  { date: "2025-07-08", cumulativeProfit: 1500 },
  { date: "2025-07-15", cumulativeProfit: 2300 },
  { date: "2025-07-22", cumulativeProfit: 1800 },
  { date: "2025-07-29", cumulativeProfit: 3200 },
  { date: "2025-08-05", cumulativeProfit: 4100 }
];

// 精度分析ダミーデータ
export const mockAccuracyData: AccuracyData[] = [
  { range: "0.6-0.7", totalHorses: 125, hitHorses: 82, accuracy: 0.656 },
  { range: "0.5-0.6", totalHorses: 224, hitHorses: 140, accuracy: 0.625 },
  { range: "0.4-0.5", totalHorses: 392, hitHorses: 197, accuracy: 0.503 },
  { range: "0.3-0.4", totalHorses: 594, hitHorses: 212, accuracy: 0.357 },
  { range: "0.2-0.3", totalHorses: 877, hitHorses: 238, accuracy: 0.271 },
  { range: "0.1-0.2", totalHorses: 1382, hitHorses: 208, accuracy: 0.151 },
  { range: "0.0-0.1", totalHorses: 2046, hitHorses: 95, accuracy: 0.046 }
];
```

## 5. 実装要件

### 5.1 機能要件
- **レスポンシブデザイン**: スマホファーストで実装
- **ルーティング**: React Router でページ遷移
- **推奨表示**: ⭐マークで推奨馬を明示
- **確率表示**: パーセント表示（小数点1桁）
- **並び順**: 馬番順での表示

### 5.2 UI/UX要件
- **シンプル表示**: 一覧画面では情報を絞る
- **視覚的明確さ**: 推奨馬が一目でわかる
- **タップしやすさ**: スマホでの操作性重視
- **ローディング**: データ取得中の表示

### 5.3 パフォーマンス
- **軽量**: 不要なライブラリは使わない
- **高速**: ページ遷移の体感速度重視

## 6. 開発環境・手順

### 6.1 Docker開発環境構築
**重要**: ローカル環境を汚さずにコンテナで開発

#### Dockerfile構成
```dockerfile
FROM node:18-alpine
WORKDIR /app

# package.json をコピーして依存関係をインストール
COPY package*.json ./
RUN npm install

# アプリケーションのソースをコピー
COPY . .

# 開発サーバーのポートを公開
EXPOSE 3000

# 開発サーバーを起動
CMD ["npm", "start"]
```

#### docker-compose.yml構成
```yaml
version: '3.8'
services:
  frontend:
    build: .
    ports:
      - "3000:3000"
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - CHOKIDAR_USEPOLLING=true  # ホットリロード用
      - WATCHPACK_POLLING=true
    stdin_open: true
    tty: true
```

### 6.2 セットアップ手順
```bash
# 1. Docker環境でプロジェクト作成
docker run --rm -v $(pwd):/app -w /app node:18-alpine npx create-react-app . --template typescript

# 2. 必要なライブラリをインストール  
docker run --rm -v $(pwd):/app -w /app node:18-alpine npm install react-router-dom recharts @types/node

# 3. Dockerfile と docker-compose.yml を作成

# 4. コンテナで開発サーバー起動
docker-compose up

# 5. ブラウザで http://localhost:3000 にアクセス
```

### 6.3 開発フロー
- **コード編集**: ローカルエディタで編集
- **実行環境**: すべてコンテナ内で実行
- **ホットリロード**: コード変更が即座に反映
- **ポータビリティ**: 他の環境でも同じ構成で動作

### 6.4 実装順序
1. **プロジェクト構造作成** + 型定義
2. **ダミーデータ作成**
3. **HomePage実装** (レース一覧優先)
4. **HomePage分析部分実装** (グラフ + テーブル)
5. **RaceDetailPage実装** 
6. **レスポンシブ調整** + UI改善

### 6.5 完成目標
- ダミーデータで完全に動作するReactアプリ
- スマホ・PCどちらでも使いやすいUI
- バックエンドAPIに接続可能な構造

---

**作成日**: 2025年8月5日  
**フェーズ**: フロントエンド開発（ダミーデータ版）
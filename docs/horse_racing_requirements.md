# 競馬予測マイクロサービスアプリ 全体要件定義書

## 1. プロジェクト概要

### 1.1 目的
- 機械学習による競馬の複勝確率予測結果を表示するWebアプリケーション
- 競馬ファンが馬券購入の参考にする
- マイクロサービスアーキテクチャの学習を目的とした開発

### 1.2 ユーザー
- **主要ユーザー**: 競馬ファン（馬券購入の参考）
- **利用目的**: 予想結果を見て楽しむ + 馬券購入判断

### 1.3 機能概要
- AI予想結果の表示（複勝確率）
- 過去の収支シミュレーション
- 予想精度の分析表示
- レース情報・馬情報の表示

## 2. システムアーキテクチャ

### 2.1 全体構成
```
Frontend (React + TypeScript)
    ↓
API Gateway (Kong/Nginx)
    ↓
┌─────────────────────────────────────┐
│        Microservices                │
│  ┌─────────────────────────────────┐ │
│  │ prediction-service (port: 8081) │ │
│  │ user-service       (port: 8082) │ │
│  └─────────────────────────────────┘ │
└─────────────────────────────────────┘
    ↓
MySQL (単一インスタンス・複数スキーマ)
```

### 2.2 マイクロサービス分割
| サービス名 | 責務 | 管理スキーマ | ポート |
|-----------|------|-------------|--------|
| prediction-service | 予測結果・レース情報・馬データ統合管理 | prediction_service | 8081 |
| user-service | ユーザー管理・認証（将来実装） | user_service | 8082 |

### 2.3 予測データ処理フロー
```
Python MLバッチ処理（cron）
    ↓
予測結果をMySQLに保存
    ↓
Spring Boot API が予測結果を提供
    ↓
React Frontend が結果を表示
```

## 3. 技術スタック

### 3.1 フロントエンド
- **Framework**: React + TypeScript + Vite
- **UI**: レスポンシブデザイン（スマホ対応必須）
- **グラフ**: Recharts
- **Port**: 3000

### 3.2 バックエンド
- **Framework**: Java Spring Boot
- **主要ライブラリ**:
  - Spring Data JPA
  - Spring Security (将来のJWT認証)
  - Spring Boot Actuator

### 3.3 データベース
- **DBMS**: MySQL (単一インスタンス)
- **構成**: スキーマ分離
  - `prediction_service`: 統合データ（レース + 馬 + 予測結果）
  - `user_service`: ユーザー情報（将来実装）

### 3.4 インフラ
- **開発環境**: Docker Compose
- **本番環境**: Google Cloud Run
- **認証**: 当面なし（将来JWT実装）

## 4. データ設計

### 4.1 予測データ構造
```sql
-- prediction_service.race_predictions
CREATE TABLE race_predictions (
    id BIGINT PRIMARY KEY,
    
    -- レース情報
    race_id VARCHAR(50),
    race_name VARCHAR(100),
    venue VARCHAR(50),         -- 開催場（東京、京都など）
    race_number INT,           -- 第何レース
    race_date DATE,
    race_time TIME,
    distance INT,              -- 距離
    surface VARCHAR(10),       -- 芝/ダート
    
    -- 馬情報
    horse_number INT,          -- 馬番
    horse_name VARCHAR(50),    -- 馬名
    
    -- 予測結果
    place_probability DECIMAL(5,4),  -- 複勝確率（0.0-1.0）
    is_recommended BOOLEAN,          -- 購入推奨フラグ（バックエンドで計算）
    
    created_at TIMESTAMP,
    updated_at TIMESTAMP,
    
    UNIQUE KEY uk_race_horse (race_id, horse_number)
);
```

### 4.2 分析データ構造
```sql
-- 収支シミュレーション用
CREATE TABLE profit_simulation (
    date DATE PRIMARY KEY,
    cumulative_profit INT,     -- 累積収支
    daily_profit INT          -- 日次収支
);

-- 精度分析用
CREATE TABLE accuracy_analysis (
    probability_range VARCHAR(10), -- "0.6-0.7"
    total_horses INT,              -- 対象馬数
    hit_horses INT,                -- 的中馬数
    accuracy DECIMAL(5,4)          -- 的中率
);
```

## 5. API設計（概要）

### 5.1 prediction-service API
```
GET /api/races/today          # 今日のレース一覧
GET /api/races/{raceId}       # レース詳細 + 予測結果
GET /api/analysis/profit      # 収支シミュレーション
GET /api/analysis/accuracy    # 予想精度分析
```

### 5.2 レスポンス例
```json
// GET /api/races/today
{
  "races": [
    {
      "raceId": "202508081201",
      "venue": "東京",
      "raceNumber": 8,
      "raceTime": "14:40",
      "distance": 1600,
      "surface": "芝",
      "horseCount": 12,
      "hasRecommendation": true
    }
  ]
}

// GET /api/races/{raceId}
{
  "raceInfo": {
    "raceId": "202508081201",
    "raceName": "第8レース",
    "venue": "東京",
    "distance": 1600,
    "surface": "芝"
  },
  "predictions": [
    {
      "horseNumber": 1,
      "horseName": "ディバイングレース",
      "placeProbability": 0.087,
      "isRecommended": false
    },
    {
      "horseNumber": 9,
      "horseName": "エフォートレス", 
      "placeProbability": 0.666,
      "isRecommended": true
    }
  ]
}
```

## 6. 開発方針

### 6.1 段階的開発
1. **Phase 1**: フロントエンド（ダミーデータ）
2. **Phase 2**: prediction-service 実装
3. **Phase 3**: MySQL連携・本番デプロイ
4. **Phase 4**: 認証機能追加

### 6.2 学習重点
- マイクロサービス間通信
- Docker/Cloud Run でのデプロイ
- レスポンシブWebデザイン
- Spring Boot + JPA

## 7. 制約事項
- 学習目的のため、完全な本番品質は目指さない
- 初期は認証機能なし
- 実在競馬データは使用せず、サンプルデータで開発
- コスト最小化（MySQL単一インスタンス、Cloud Run従量課金）

---

**作成日**: 2025年8月5日  
**対象**: マイクロサービス学習用競馬予測アプリ
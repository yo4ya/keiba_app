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
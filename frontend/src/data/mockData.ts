import type { Race, RaceDetail, ProfitData, AccuracyData } from '../types';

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
  },
  {
    raceId: "202508081203",
    venue: "東京",
    raceNumber: 10,
    raceTime: "15:45",
    distance: 1400,
    surface: "ダート",
    horseCount: 14,
    hasRecommendation: true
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
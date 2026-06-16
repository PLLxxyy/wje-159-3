import type { TrainInfo, DailyStats, DestinationRank, NoticeItem } from "../types";

const destinations = [
  "北京南", "上海虹桥", "广州南", "深圳北", "成都东",
  "武汉", "西安北", "南京南", "杭州东", "重庆西",
  "天津南", "长沙南", "郑州东", "济南西", "昆明南",
];

const gates = ["A1", "A2", "A3", "B1", "B2", "B3", "C1", "C2"];

const trainPrefixes = ["G", "D", "C"];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateTime(base: number): string {
  const h = 6 + Math.floor(((base * 37) % 18));
  const m = Math.floor(((base * 53) % 60));
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function generateTrainNo(index: number): string {
  const prefix = trainPrefixes[index % 3];
  const num = 1000 + ((index * 7 + 123) % 9000);
  return `${prefix}${num}`;
}

export function generateTrains(count: number = 18): TrainInfo[] {
  const statuses: TrainInfo["status"][] = ["waiting", "checking", "departed"];
  return Array.from({ length: count }, (_, i) => ({
    id: `train-${i}`,
    trainNo: generateTrainNo(i),
    destination: destinations[i % destinations.length],
    departureTime: generateTime(i),
    gate: gates[i % gates.length],
    platform: (i % 6) + 1,
    status: statuses[i % 3],
  }));
}

export function generateStats(): DailyStats {
  return {
    totalDepartures: 120 + Math.floor(Math.random() * 40),
    onTimeRate: 92 + Math.random() * 7,
    currentPassengers: 8000 + Math.floor(Math.random() * 4000),
  };
}

export function generateDestinationRanks(): DestinationRank[] {
  const shuffled = [...destinations].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 8).map((name) => ({
    name,
    count: 5 + Math.floor(Math.random() * 25),
  }));
}

export const notices: NoticeItem[] = [
  { id: 1, text: "温馨提示：请提前 15 分钟到达检票口，以免耽误行程。", type: "info" },
  { id: 2, text: "G1234 次列车开始检票，请前往 B2 检票口。", type: "check" },
  { id: 3, text: "D5678 次列车即将发车，请尽快上车。", type: "warning" },
  { id: 4, text: "今日客流量较大，请注意保管好随身物品。", type: "info" },
  { id: 5, text: "C9012 次列车开始检票，请前往 A1 检票口。", type: "check" },
  { id: 6, text: "候车大厅设有充电区域，位于东侧 C 区。", type: "info" },
  { id: 7, text: "G2468 次列车检票口变更为 C1，请留意广播通知。", type: "warning" },
  { id: 8, text: "D3579 次列车开始检票，请前往 B1 检票口。", type: "check" },
];

export const initialTrains = generateTrains(18);
export const initialStats = generateStats();
export const initialRanks = generateDestinationRanks();

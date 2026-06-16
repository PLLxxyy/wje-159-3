import type {
  TrainInfo,
  DailyStats,
  DestinationRank,
  NoticeItem,
  SeatStats,
  SeatCapacity,
  SeatAvailability,
} from "../types";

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

function generateSeatCapacity(trainType: string): SeatCapacity {
  if (trainType === "G") {
    return { secondClass: 1100, firstClass: 180, businessClass: 36 };
  } else if (trainType === "D") {
    return { secondClass: 960, firstClass: 140, businessClass: 24 };
  } else {
    return { secondClass: 720, firstClass: 90, businessClass: 16 };
  }
}

function generateSeats(capacity: SeatCapacity): SeatAvailability {
  const secondLeft = Math.max(0, Math.floor(capacity.secondClass * (0.02 + Math.random() * 0.35)));
  const firstLeft = Math.max(0, Math.floor(capacity.firstClass * (0.05 + Math.random() * 0.4)));
  const businessLeft = Math.max(0, Math.floor(capacity.businessClass * (0.1 + Math.random() * 0.5)));
  return {
    secondClass: secondLeft,
    firstClass: firstLeft,
    businessClass: businessLeft,
  };
}

export function generateTrains(count: number = 18): TrainInfo[] {
  const statuses: TrainInfo["status"][] = ["waiting", "checking", "departed"];
  return Array.from({ length: count }, (_, i) => {
    const prefix = trainPrefixes[i % 3];
    const capacity = generateSeatCapacity(prefix);
    const seats = generateSeats(capacity);
    return {
      id: `train-${i}`,
      trainNo: generateTrainNo(i),
      destination: destinations[i % destinations.length],
      departureTime: generateTime(i),
      gate: gates[i % gates.length],
      platform: (i % 6) + 1,
      status: statuses[i % 3],
      seats,
      seatCapacity: capacity,
    };
  });
}

export function generateStats(): DailyStats {
  return {
    totalDepartures: 120 + Math.floor(Math.random() * 40),
    onTimeRate: 92 + Math.random() * 7,
    currentPassengers: 8000 + Math.floor(Math.random() * 4000),
  };
}

export function generateSeatStats(trains: TrainInfo[]): SeatStats {
  let totalCap2 = 0, totalCap1 = 0, totalCapBiz = 0;
  let totalSold2 = 0, totalSold1 = 0, totalSoldBiz = 0;

  for (const t of trains) {
    totalCap2 += t.seatCapacity.secondClass;
    totalCap1 += t.seatCapacity.firstClass;
    totalCapBiz += t.seatCapacity.businessClass;
    totalSold2 += (t.seatCapacity.secondClass - t.seats.secondClass);
    totalSold1 += (t.seatCapacity.firstClass - t.seats.firstClass);
    totalSoldBiz += (t.seatCapacity.businessClass - t.seats.businessClass);
  }

  const totalCapacity = totalCap2 + totalCap1 + totalCapBiz;
  const totalSold = totalSold2 + totalSold1 + totalSoldBiz;

  return {
    overallLoadRate: totalCapacity > 0 ? (totalSold / totalCapacity) * 100 : 0,
    secondClassLoadRate: totalCap2 > 0 ? (totalSold2 / totalCap2) * 100 : 0,
    firstClassLoadRate: totalCap1 > 0 ? (totalSold1 / totalCap1) * 100 : 0,
    businessClassLoadRate: totalCapBiz > 0 ? (totalSoldBiz / totalCapBiz) * 100 : 0,
    totalSecondClassSold: totalSold2,
    totalFirstClassSold: totalSold1,
    totalBusinessClassSold: totalSoldBiz,
    totalCapacity,
    totalSold,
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
export const initialSeatStats = generateSeatStats(initialTrains);
export const initialRanks = generateDestinationRanks();

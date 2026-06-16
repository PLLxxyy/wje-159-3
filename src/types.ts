export interface TrainInfo {
  id: string;
  trainNo: string;
  destination: string;
  departureTime: string;
  gate: string;
  platform: number;
  status: "waiting" | "checking" | "departed";
}

export interface DailyStats {
  totalDepartures: number;
  onTimeRate: number;
  currentPassengers: number;
}

export interface DestinationRank {
  name: string;
  count: number;
}

export interface NoticeItem {
  id: number;
  text: string;
  type: "info" | "check" | "warning";
}

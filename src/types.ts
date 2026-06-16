export interface SeatAvailability {
  secondClass: number;
  firstClass: number;
  businessClass: number;
}

export interface SeatCapacity {
  secondClass: number;
  firstClass: number;
  businessClass: number;
}

export interface TrainInfo {
  id: string;
  trainNo: string;
  destination: string;
  departureTime: string;
  gate: string;
  platform: number;
  status: "waiting" | "checking" | "departed";
  seats: SeatAvailability;
  seatCapacity: SeatCapacity;
}

export interface DailyStats {
  totalDepartures: number;
  onTimeRate: number;
  currentPassengers: number;
}

export interface SeatStats {
  overallLoadRate: number;
  secondClassLoadRate: number;
  firstClassLoadRate: number;
  businessClassLoadRate: number;
  totalSecondClassSold: number;
  totalFirstClassSold: number;
  totalBusinessClassSold: number;
  totalCapacity: number;
  totalSold: number;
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

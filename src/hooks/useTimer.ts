import { useState, useEffect, useCallback } from "react";
import type { TrainInfo, DailyStats, DestinationRank, SeatStats } from "../types";
import {
  generateTrains,
  generateStats,
  generateSeatStats,
  generateDestinationRanks,
  initialTrains,
  initialStats,
  initialSeatStats,
  initialRanks,
} from "../data/mockData";

export function useTimer(intervalMs: number = 5000) {
  const [trains, setTrains] = useState<TrainInfo[]>(initialTrains);
  const [stats, setStats] = useState<DailyStats>(initialStats);
  const [seatStats, setSeatStats] = useState<SeatStats>(initialSeatStats);
  const [ranks, setRanks] = useState<DestinationRank[]>(initialRanks);

  const refresh = useCallback(() => {
    const newTrains = generateTrains(18);
    setTrains(newTrains);
    setStats(generateStats());
    setSeatStats(generateSeatStats(newTrains));
    setRanks(generateDestinationRanks());
  }, []);

  useEffect(() => {
    const timer = setInterval(refresh, intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs, refresh]);

  return { trains, stats, seatStats, ranks, refresh };
}

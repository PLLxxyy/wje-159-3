import { useState, useEffect, useCallback } from "react";
import type { TrainInfo, DailyStats, DestinationRank } from "../types";
import {
  generateTrains,
  generateStats,
  generateDestinationRanks,
  initialTrains,
  initialStats,
  initialRanks,
} from "../data/mockData";

export function useTimer(intervalMs: number = 5000) {
  const [trains, setTrains] = useState<TrainInfo[]>(initialTrains);
  const [stats, setStats] = useState<DailyStats>(initialStats);
  const [ranks, setRanks] = useState<DestinationRank[]>(initialRanks);

  const refresh = useCallback(() => {
    setTrains(generateTrains(18));
    setStats(generateStats());
    setRanks(generateDestinationRanks());
  }, []);

  useEffect(() => {
    const timer = setInterval(refresh, intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs, refresh]);

  return { trains, stats, ranks, refresh };
}

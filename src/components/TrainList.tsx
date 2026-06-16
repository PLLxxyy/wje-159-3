import { useEffect, useRef, useState } from "react";
import type { TrainInfo } from "../types";

interface Props {
  trains: TrainInfo[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const statusLabel: Record<TrainInfo["status"], string> = {
  waiting: "候车",
  checking: "检票中",
  departed: "已发车",
};

const statusClass: Record<TrainInfo["status"], string> = {
  waiting: "status-waiting",
  checking: "status-checking",
  departed: "status-departed",
};

export default function TrainList({ trains, selectedId, onSelect }: Props) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const itemHeight = 54;

  useEffect(() => {
    const timer = setInterval(() => {
      setOffset((prev) => {
        const maxOffset = trains.length * itemHeight;
        return prev >= maxOffset ? 0 : prev + 1;
      });
    }, 50);
    return () => clearInterval(timer);
  }, [trains.length]);

  const doubled = [...trains, ...trains];

  return (
    <div className="train-list-wrapper" ref={wrapperRef}>
      <div
        className="train-list"
        style={{ transform: `translateY(-${offset}px)` }}
      >
        {doubled.map((train, idx) => (
          <div
            key={`${train.id}-${idx}`}
            className={`train-item ${train.id === selectedId ? "active" : ""}`}
            onClick={() => onSelect(train.id)}
          >
            <div>
              <div className="train-no">{train.trainNo}</div>
              <div style={{ marginTop: 4 }}>
                <span className={`train-status ${statusClass[train.status]}`}>
                  {statusLabel[train.status]}
                </span>
              </div>
            </div>
            <div className="train-dest">{train.destination}</div>
            <div className="train-time">{train.departureTime}</div>
            <div className="train-gate">{train.gate}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

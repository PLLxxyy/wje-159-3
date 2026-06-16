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

function seatToneClass(remaining: number, capacity: number): string {
  if (capacity === 0) return "seat-low";
  const rate = remaining / capacity;
  if (rate < 0.05) return "seat-critical";
  if (rate < 0.15) return "seat-low";
  if (rate < 0.4) return "seat-mid";
  return "seat-high";
}

export default function TrainList({ trains, selectedId, onSelect }: Props) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const itemHeight = 88;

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
      <div className="train-list-header">
        <div className="tl-col-train">车次/状态</div>
        <div className="tl-col-dest">到站</div>
        <div className="tl-col-time">时间</div>
        <div className="tl-col-gate">检票口</div>
        <div className="tl-col-seats">余票（二 / 一 / 商）</div>
      </div>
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
            <div className="ti-col-train">
              <div className="train-no">{train.trainNo}</div>
              <div style={{ marginTop: 4 }}>
                <span className={`train-status ${statusClass[train.status]}`}>
                  {statusLabel[train.status]}
                </span>
              </div>
            </div>
            <div className="ti-col-dest train-dest">{train.destination}</div>
            <div className="ti-col-time train-time">{train.departureTime}</div>
            <div className="ti-col-gate train-gate">{train.gate}</div>
            <div className="ti-col-seats seats">
              <span className={`seat-tag ${seatToneClass(train.seats.secondClass, train.seatCapacity.secondClass)}`}>
                二 {train.seats.secondClass}
              </span>
              <span className={`seat-tag ${seatToneClass(train.seats.firstClass, train.seatCapacity.firstClass)}`}>
                一 {train.seats.firstClass}
              </span>
              <span className={`seat-tag ${seatToneClass(train.seats.businessClass, train.seatCapacity.businessClass)}`}>
                商 {train.seats.businessClass}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState } from "react";
import { useTimer } from "./hooks/useTimer";
import TrainList from "./components/TrainList";
import Station3D from "./components/Station3D";
import StatsPanel from "./components/StatsPanel";
import NoticeBar from "./components/NoticeBar";

export default function App() {
  const { trains, stats, seatStats, ranks } = useTimer(6000);
  const [selectedTrainId, setSelectedTrainId] = useState<string | null>(null);

  const selectedTrain = trains.find((t) => t.id === selectedTrainId) ?? null;

  return (
    <div className="dashboard">
      <div className="panel-left">
        <div className="panel-header">
          <span className="panel-header-icon" />
          列车信息
        </div>
        <TrainList
          trains={trains}
          selectedId={selectedTrainId}
          onSelect={setSelectedTrainId}
        />
      </div>

      <div className="panel-center">
        <div className="center-title">高铁站台运行总览</div>
        <div className="center-subtitle">REAL-TIME PLATFORM OVERVIEW</div>
        <Station3D trains={trains} selectedPlatform={selectedTrain?.platform ?? null} />
        {selectedTrain && (
          <div className="selected-train-info">
            {selectedTrain.trainNo} / {selectedTrain.destination} / {selectedTrain.departureTime} / {selectedTrain.platform} 站台
          </div>
        )}
      </div>

      <div className="panel-right">
        <StatsPanel stats={stats} seatStats={seatStats} ranks={ranks} />
      </div>

      <NoticeBar />
    </div>
  );
}

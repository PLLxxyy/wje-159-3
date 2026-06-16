import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import type { DailyStats, DestinationRank } from "../types";

interface Props {
  stats: DailyStats;
  ranks: DestinationRank[];
}

const RING_COLORS = ["#00d4ff", "#1a2a3a"];

export default function StatsPanel({ stats, ranks }: Props) {
  const onTimeData = [
    { name: "准点", value: stats.onTimeRate },
    { name: "晚点", value: 100 - stats.onTimeRate },
  ];

  const barData = ranks
    .slice()
    .sort((a, b) => b.count - a.count)
    .map((r) => ({ name: r.name.replace(/东南西北中/, ""), count: r.count }));

  return (
    <>
      <div className="panel-header">
        <span className="panel-header-icon" />
        实时数据
      </div>

      <div style={{ flex: 1, overflow: "auto", paddingTop: 12 }}>
        <div className="stat-row">
          <div className="stat-box">
            <div className="stat-value">{stats.totalDepartures}</div>
            <div className="stat-label">今日发车数</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">{stats.currentPassengers.toLocaleString()}</div>
            <div className="stat-label">当前在站人数</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="chart-title">准点率</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 120, height: 120 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={onTimeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={32}
                    outerRadius={50}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                    stroke="none"
                  >
                    {onTimeData.map((_, i) => (
                      <Cell key={i} fill={RING_COLORS[i]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div>
              <div style={{ fontSize: 32, fontWeight: 700, color: "#00d4ff" }}>
                {stats.onTimeRate.toFixed(1)}%
              </div>
              <div style={{ fontSize: 11, color: "#5588aa", marginTop: 4 }}>
                全路列车准点运行
              </div>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="chart-title">热门目的地 TOP 8</div>
          <div style={{ width: "100%", height: 200 }}>
            <ResponsiveContainer>
              <BarChart data={barData} layout="vertical" margin={{ left: 0, right: 10, top: 0, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={48}
                  tick={{ fill: "#8899aa", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "rgba(10, 20, 40, 0.9)",
                    border: "1px solid rgba(0, 180, 255, 0.3)",
                    borderRadius: 6,
                    color: "#e0e6f0",
                    fontSize: 12,
                  }}
                />
                <Bar
                  dataKey="count"
                  fill="url(#barGradient)"
                  radius={[0, 4, 4, 0]}
                  barSize={14}
                />
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="#00d4ff" stopOpacity={1} />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );
}

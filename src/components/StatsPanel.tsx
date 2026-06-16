import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar } from "recharts";
import type { DailyStats, DestinationRank, SeatStats } from "../types";

interface Props {
  stats: DailyStats;
  seatStats: SeatStats;
  ranks: DestinationRank[];
}

const RING_COLORS = ["#00d4ff", "#1a2a3a"];
const SEAT_COLORS = {
  second: "#00d4ff",
  first: "#7c83ff",
  business: "#ffa940",
};

export default function StatsPanel({ stats, seatStats, ranks }: Props) {
  const onTimeData = [
    { name: "准点", value: stats.onTimeRate },
    { name: "晚点", value: 100 - stats.onTimeRate },
  ];

  const loadData = [
    { name: "载客率", value: seatStats.overallLoadRate, fill: "#00d4ff" },
  ];

  const classLoadData = [
    { name: "商务座", rate: seatStats.businessClassLoadRate, sold: seatStats.totalBusinessClassSold, color: SEAT_COLORS.business },
    { name: "一等座", rate: seatStats.firstClassLoadRate, sold: seatStats.totalFirstClassSold, color: SEAT_COLORS.first },
    { name: "二等座", rate: seatStats.secondClassLoadRate, sold: seatStats.totalSecondClassSold, color: SEAT_COLORS.second },
  ].sort((a, b) => a.rate - b.rate);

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
          <div className="chart-title">座席利用率 · 整体载客率</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 120, height: 120 }}>
              <ResponsiveContainer>
                <RadialBarChart cx="50%" cy="50%" innerRadius="30" outerRadius="50" barSize={14} data={loadData} startAngle={90} endAngle={-270}>
                  <RadialBar dataKey="value" cornerRadius={4} background={{ fill: "rgba(0, 212, 255, 0.15" }} />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 32, fontWeight: 700, color: "#00d4ff" }}>
                {seatStats.overallLoadRate.toFixed(1)}%
              </div>
              <div style={{ fontSize: 11, color: "#5588aa", marginTop: 4 }}>
                已售 {seatStats.totalSold.toLocaleString()} / 共 {seatStats.totalCapacity.toLocaleString()}
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginTop: 10 }}>
            <div className="seat-class-stat">
              <div className="sc-label" style={{ color: SEAT_COLORS.second }}>二等座</div>
              <div className="sc-rate">{seatStats.secondClassLoadRate.toFixed(0)}%</div>
              <div className="sc-sub">已售 {seatStats.totalSecondClassSold.toLocaleString()}</div>
            </div>
            <div className="seat-class-stat">
              <div className="sc-label" style={{ color: SEAT_COLORS.first }}>一等座</div>
              <div className="sc-rate">{seatStats.firstClassLoadRate.toFixed(0)}%</div>
              <div className="sc-sub">已售 {seatStats.totalFirstClassSold.toLocaleString()}</div>
            </div>
            <div className="seat-class-stat">
              <div className="sc-label" style={{ color: SEAT_COLORS.business }}>商务座</div>
              <div className="sc-rate">{seatStats.businessClassLoadRate.toFixed(0)}%</div>
              <div className="sc-sub">已售 {seatStats.totalBusinessClassSold.toLocaleString()}</div>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="chart-title">各等级上座率</div>
          <div style={{ width: "100%", height: 120 }}>
            <ResponsiveContainer>
              <BarChart data={classLoadData} layout="vertical" margin={{ left: 0, right: 10, top: 4, bottom: 4 }}>
                <XAxis type="number" domain={[0, 100]} hide />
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
                  formatter={(value: number, name) => {
                    const item = classLoadData.find((d) => d.name === name);
                    return item ? [`${value.toFixed(1)}% · 已售 ${item.sold.toLocaleString()}`, name] : [`${value.toFixed(1)}%`, name];
                  }}
                />
                <Bar dataKey="rate" radius={[0, 4, 4, 0]} barSize={14}>
                  {classLoadData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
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

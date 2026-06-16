import { notices } from "../data/mockData";

export default function NoticeBar() {
  const doubled = [...notices, ...notices];

  return (
    <div className="notice-bar">
      <div className="notice-icon">广播通知</div>
      <div style={{ flex: 1, overflow: "hidden" }}>
        <div className="notice-scroll">
          {doubled.map((n, i) => (
            <span key={`${n.id}-${i}`} className="notice-item">
              {n.type === "warning" || n.type === "check" ? (
                <span className="highlight">{n.text}</span>
              ) : (
                n.text
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

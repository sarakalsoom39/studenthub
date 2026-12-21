import Icon from "./Icon.jsx";

// One dashboard statistic card. "tone" picks the colour (purple, green or red).
export default function StatCard({ icon, value, label, tone }) {
  return (
    <div className={`stat-card ${tone}`}>
      <span className="stat-icon"><Icon name={icon} size={22} /></span>
      <div>
        <strong className="stat-value">{value}</strong>
        <span className="stat-label">{label}</span>
      </div>
    </div>
  );
}

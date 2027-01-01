
interface UpgradeCardProps {
  onEnable: () => void;
}

const features = [
  "Daily article generation",
  "Automatic publishing",
  "Smart scheduling",
  "WordPress Auto Publish",
];

const UpgradeCard: React.FC<UpgradeCardProps> = ({ onEnable }) => (
  <div className="bg-night theme-dark rounded-2xl p-6 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
    <div>
      <h2 className="font-medium text-lg mb-1">Enable smart automation</h2>
      <ul className="text-sm text-teal-100 space-y-1 mt-2">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-surface/70" />
            {f}
          </li>
        ))}
      </ul>
    </div>
    <button
      onClick={onEnable}
      className="bg-surface text-accent font-medium text-sm px-5 py-2.5 rounded-xl hover:bg-accent-soft transition-colors shrink-0"
    >
      Enable
    </button>
  </div>
);

export default UpgradeCard;
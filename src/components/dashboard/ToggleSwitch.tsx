
interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}

/**
 * On/off switch. The knob rests at the end of the track when on, in both reading directions.
 */
const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ checked, onChange, label, disabled = false }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    disabled={disabled}
    onClick={() => onChange(!checked)}
    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-1 disabled:opacity-60 disabled:cursor-wait ${
      checked ? "bg-signal" : "bg-line-strong"
    }`}
  >
    <span
      className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition duration-200 ease-in-out ${
        checked ? "end-1" : "end-6"
      }`}
    />
  </button>
);

export default ToggleSwitch;

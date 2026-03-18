export default function FilterChips({ options, active, onChange, className = '' }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {options.map((opt) => {
        const isActive = Array.isArray(active) ? active.includes(opt.value) : active === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`sensor-pill transition-all ${isActive ? 'sensor-pill-active' : 'sensor-pill-inactive'}`}
          >
            {opt.icon && <span className="mr-1">{opt.icon}</span>}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

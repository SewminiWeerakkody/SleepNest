import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1A1A2E] border border-[#2A2A4E] rounded-xl px-3 py-2 shadow-lg text-xs font-inter">
      <p className="text-gray-400 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }} className="font-medium">
          {p.name}: {p.value}{p.name === 'Temp' ? '°C' : p.name === 'Humidity' ? '%' : ' dB'}
        </p>
      ))}
    </div>
  );
};

// Triangle marker for noise spikes
const SpikeMarker = (props) => {
  const { cx, cy, payload } = props;
  if (!payload.isSpike) return null;
  return (
    <polygon
      points={`${cx},${cy - 8} ${cx - 5},${cy + 2} ${cx + 5},${cy + 2}`}
      fill="#FFB347"
      opacity={0.9}
    />
  );
};

export default function NightTimeline({ data = [], height = 260 }) {
  return (
    <div className="bg-[#1A1A2E] rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-inter font-semibold text-sm text-gray-200">Tonight's Sleep Environment</h3>
        <span className="text-[10px] font-inter text-gray-500">9:00 PM – Now</span>
      </div>
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data} margin={{ top: 10, right: 10, bottom: 0, left: -15 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2A2A4E" vertical={false} />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 10, fill: '#6B7280', fontFamily: 'Inter' }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fontSize: 10, fill: '#6B7280', fontFamily: 'Inter' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          {/* Safe range bands */}
          <ReferenceLine y={26} stroke="#FF6B6B" strokeDasharray="3 3" strokeOpacity={0.5} strokeWidth={1} />
          <ReferenceLine y={20} stroke="#4ECDC4" strokeDasharray="3 3" strokeOpacity={0.5} strokeWidth={1} />
          <Line
            type="monotone"
            dataKey="temp"
            name="Temp"
            stroke="#FF6B6B"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
            animationDuration={1000}
          />
          <Line
            type="monotone"
            dataKey="humidity"
            name="Humidity"
            stroke="#4ECDC4"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
            animationDuration={1200}
          />
          <Line
            type="monotone"
            dataKey="noise"
            name="Noise"
            stroke="#FFB347"
            strokeWidth={1.5}
            dot={<SpikeMarker />}
            activeDot={{ r: 3 }}
            animationDuration={1400}
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex gap-4 mt-2">
        {[
          { color: '#FF6B6B', label: 'Temperature' },
          { color: '#4ECDC4', label: 'Humidity' },
          { color: '#FFB347', label: 'Noise' },
        ].map(({ color, label }) => (
          <span key={label} className="flex items-center gap-1 text-[10px] font-inter text-gray-500">
            <span className="w-3 h-0.5 rounded-full inline-block" style={{ backgroundColor: color }} />
            {label}
          </span>
        ))}
        <span className="flex items-center gap-1 text-[10px] font-inter text-gray-500">
          <span className="text-[#FFB347]">▲</span> Spike
        </span>
      </div>
    </div>
  );
}

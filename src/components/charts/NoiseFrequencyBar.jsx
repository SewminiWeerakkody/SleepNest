import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, Legend
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl px-3 py-2 shadow-card text-xs font-inter">
      <p className="font-medium text-[#2D3436] mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.fill || p.color }} className="font-medium">
          {p.name}: {p.value} spikes
        </p>
      ))}
    </div>
  );
};

export default function NoiseFrequencyBar({ data = [], height = 200 }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-card h-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-inter font-semibold text-sm text-[#2D3436]">Noise Spike Frequency by Hour</h3>
        <div className="flex gap-2">
          {[
            { color: '#2ECC71', label: '<40 dB' },
            { color: '#FFB347', label: '40–60 dB' },
            { color: '#FF6B6B', label: '>60 dB' },
          ].map(({ color, label }) => (
            <span key={label} className="flex items-center gap-1 text-[10px] font-inter text-[#636E72]">
              <span className="w-2 h-2 rounded-sm inline-block" style={{ backgroundColor: color }} />
              {label}
            </span>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: -20 }} barGap={2}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F5F5F5" vertical={false} />
          <XAxis
            dataKey="hour"
            tick={{ fontSize: 10, fill: '#9CA3AF', fontFamily: 'Inter' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: '#9CA3AF', fontFamily: 'Inter' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="low" name="Low (<40dB)" fill="#2ECC71" radius={[3, 3, 0, 0]} maxBarSize={30} />
          <Bar dataKey="medium" name="Medium (40–60dB)" fill="#FFB347" radius={[3, 3, 0, 0]} maxBarSize={30} />
          <Bar dataKey="high" name="High (>60dB)" fill="#FF6B6B" radius={[3, 3, 0, 0]} maxBarSize={30} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

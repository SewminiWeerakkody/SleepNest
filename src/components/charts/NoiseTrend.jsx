import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl px-3 py-2 shadow-card text-xs font-inter">
      <p className="text-[#636E72] mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }} className="font-medium">
          {p.name}: {p.value} dB
        </p>
      ))}
    </div>
  );
};

export default function NoiseTrend({ data = [], height = 140 }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-inter font-medium text-[#2D3436]">Noise Flow</span>
        <span className="text-[11px] font-inter text-[#636E72]">Last 6h</span>
      </div>
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
          <defs>
            <linearGradient id="noiseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#6C63FF" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" vertical={false} />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 10, fill: '#9CA3AF', fontFamily: 'Inter' }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            domain={[20, 80]}
            tick={{ fontSize: 10, fill: '#9CA3AF', fontFamily: 'Inter' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="noise"
            name="Noise"
            stroke="#6C63FF"
            strokeWidth={2}
            fill="url(#noiseGrad)"
            dot={false}
            activeDot={{ r: 4, fill: '#6C63FF' }}
            animationDuration={1200}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

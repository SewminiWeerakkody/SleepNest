import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine
} from 'recharts';

const timeColors = {
  night: '#6C63FF',
  morning: '#FFB347',
  afternoon: '#4ECDC4',
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  return (
    <div className="bg-white border border-gray-100 rounded-xl px-3 py-2 shadow-card text-xs font-inter">
      <p className="font-medium text-[#2D3436]">Noise: {d?.noise} dB</p>
      <p className="text-[#636E72]">Motion: {d?.motion} events</p>
      <p className="mt-0.5" style={{ color: timeColors[d?.timeOfDay] }}>
        {d?.timeOfDay?.charAt(0).toUpperCase() + d?.timeOfDay?.slice(1)}
      </p>
    </div>
  );
};

const CustomDot = (props) => {
  const { cx, cy, payload } = props;
  const fill = timeColors[payload.timeOfDay] || '#6C63FF';
  return <circle cx={cx} cy={cy} r={5} fill={fill} fillOpacity={0.75} stroke="white" strokeWidth={1} />;
};

export default function CorrelationPlot({ data = [], height = 220 }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-card h-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-inter font-semibold text-sm text-[#2D3436]">Noise vs Motion</h3>
        <div className="flex gap-2">
          {Object.entries(timeColors).map(([key, color]) => (
            <span key={key} className="flex items-center gap-1 text-[10px] font-inter text-[#636E72]">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
              {key}
            </span>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={height}>
        <ScatterChart margin={{ top: 5, right: 10, bottom: 20, left: -15 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F5F5F5" />
          <XAxis
            type="number"
            dataKey="noise"
            name="Noise"
            domain={[20, 80]}
            tick={{ fontSize: 10, fill: '#9CA3AF', fontFamily: 'Inter' }}
            axisLine={false}
            tickLine={false}
            label={{ value: 'Noise (dB)', position: 'insideBottom', offset: -10, fontSize: 11, fill: '#9CA3AF', fontFamily: 'Inter' }}
          />
          <YAxis
            type="number"
            dataKey="motion"
            name="Motion"
            domain={[0, 10]}
            tick={{ fontSize: 10, fill: '#9CA3AF', fontFamily: 'Inter' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine x={55} stroke="#FFB347" strokeDasharray="4 4" strokeWidth={1.5} />
          <Scatter data={data} shape={<CustomDot />} />
        </ScatterChart>
      </ResponsiveContainer>
      <p className="text-[11px] font-inter text-[#636E72] text-center mt-1 italic">
        Higher noise correlates with increased motion
      </p>
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceArea, Legend
} from 'recharts';
import NoiseFrequencyBar from '../components/charts/NoiseFrequencyBar';
import CorrelationPlot from '../components/charts/CorrelationPlot';
import { weeklyData, noiseByHour, correlationData } from '../data/mockData';

const granularities = ['Hourly', 'Daily', 'Weekly'];
const sensorFilters = [
  { value: 'temp', label: 'Temperature' },
  { value: 'humidity', label: 'Humidity' },
  { value: 'noise', label: 'Noise' },
  { value: 'light', label: 'Light' },
  { value: 'motion', label: 'Motion' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-card text-xs font-inter min-w-[160px]">
      <p className="font-poppins font-semibold text-sm text-[#2D3436] mb-2">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center justify-between gap-3 mb-1">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-[#636E72]">{p.name}</span>
          </span>
          <span className="font-medium text-[#2D3436]">
            {p.value}{p.name === 'Temperature' ? '°C' : p.name === 'Humidity' ? '%' : ''}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function Trends() {
  const [granularity, setGranularity] = useState('Daily');
  const [activeSensors, setActiveSensors] = useState(['temp', 'humidity']);

  const toggleSensor = (val) => {
    setActiveSensors((prev) =>
      prev.includes(val) ? prev.filter((s) => s !== val) : [...prev, val]
    );
  };

  return (
    <div className="space-y-5">
      {/* Filter Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-4 shadow-card"
      >
        <div className="flex flex-wrap items-center gap-4">
          {/* Date range */}
          <div className="flex items-center gap-2 border border-gray-200 rounded-btn px-3 py-1.5 text-sm font-inter text-[#2D3436]">
            <span>📅</span>
            <span>Mar 11 – Mar 17, 2026</span>
          </div>

          {/* Granularity toggles */}
          <div className="flex gap-1 bg-[#F8F9FE] p-1 rounded-btn">
            {granularities.map((g) => (
              <button
                key={g}
                onClick={() => setGranularity(g)}
                className={`px-3 py-1 rounded-lg text-xs font-inter font-medium transition-all ${
                  granularity === g
                    ? 'bg-[#6C63FF] text-white shadow-sm'
                    : 'text-[#636E72] hover:text-[#6C63FF]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Sensor filter chips */}
          <div className="flex flex-wrap gap-2">
            {sensorFilters.map((s) => (
              <button
                key={s.value}
                onClick={() => toggleSensor(s.value)}
                className={`px-3 py-1 rounded-badge text-xs font-inter font-medium border transition-all ${
                  activeSensors.includes(s.value)
                    ? 'bg-[#6C63FF] text-white border-[#6C63FF]'
                    : 'bg-white text-[#636E72] border-gray-200 hover:border-[#6C63FF] hover:text-[#6C63FF]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Main Trend Chart */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-5 shadow-card"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-poppins font-semibold text-base text-[#2D3436]">
              Environmental Trends — Past 7 Days
            </h2>
            <p className="text-xs font-inter text-[#636E72] mt-0.5">
              Mar 11 – Mar 17, 2026 · Safe ranges highlighted
            </p>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={380}>
          <LineChart data={weeklyData} margin={{ top: 10, right: 20, bottom: 10, left: -10 }}>
            <defs>
              <linearGradient id="safeTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2ECC71" stopOpacity={0.08} />
                <stop offset="100%" stopColor="#2ECC71" stopOpacity={0.08} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F5F5F5" vertical={false} />
            <XAxis
              dataKey="day"
              tick={{ fontSize: 12, fill: '#9CA3AF', fontFamily: 'Inter' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#9CA3AF', fontFamily: 'Inter' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: '12px', fontFamily: 'Inter', paddingTop: '12px' }}
            />
            {/* Safe range bands */}
            <ReferenceArea y1={20} y2={26} fill="#2ECC71" fillOpacity={0.06} />
            <ReferenceArea y1={45} y2={60} fill="#4ECDC4" fillOpacity={0.06} />

            {activeSensors.includes('temp') && (
              <Line
                type="monotone"
                dataKey="temp"
                name="Temperature"
                stroke="#FF6B6B"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#FF6B6B', strokeWidth: 2, stroke: 'white' }}
                activeDot={{ r: 6 }}
                animationDuration={900}
              />
            )}
            {activeSensors.includes('humidity') && (
              <Line
                type="monotone"
                dataKey="humidity"
                name="Humidity"
                stroke="#4ECDC4"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#4ECDC4', strokeWidth: 2, stroke: 'white' }}
                activeDot={{ r: 6 }}
                animationDuration={1100}
              />
            )}
            {activeSensors.includes('noise') && (
              <Line
                type="monotone"
                dataKey="noise"
                name="Noise"
                stroke="#6C63FF"
                strokeWidth={2}
                strokeDasharray="5 3"
                dot={{ r: 3, fill: '#6C63FF' }}
                activeDot={{ r: 5 }}
                animationDuration={1300}
              />
            )}
            {activeSensors.includes('motion') && (
              <Line
                type="monotone"
                dataKey="noiseSpikes"
                name="Spikes"
                stroke="#FFB347"
                strokeWidth={2}
                dot={{ r: 3, fill: '#FFB347' }}
                activeDot={{ r: 5 }}
                animationDuration={1500}
              />
            )}
          </LineChart>
        </ResponsiveContainer>

        {/* Range legend */}
        <div className="flex gap-4 mt-2 px-2">
          <span className="flex items-center gap-1.5 text-[11px] font-inter text-[#636E72]">
            <span className="w-3 h-2.5 rounded-sm" style={{ background: 'rgba(46,204,113,0.15)' }} />
            Safe Temp (20–26°C)
          </span>
          <span className="flex items-center gap-1.5 text-[11px] font-inter text-[#636E72]">
            <span className="w-3 h-2.5 rounded-sm" style={{ background: 'rgba(78,205,196,0.15)' }} />
            Safe Humidity (45–60%)
          </span>
        </div>
      </motion.div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Noise frequency bar (55%) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3"
        >
          <NoiseFrequencyBar data={noiseByHour} height={210} />
        </motion.div>

        {/* Correlation scatter (45%) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <CorrelationPlot data={correlationData} height={210} />
        </motion.div>
      </div>
    </div>
  );
}

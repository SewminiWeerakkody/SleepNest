import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Moon } from 'lucide-react';

export default function ComfortGauge({ score = 92, dark = false }) {
  const safeData = [
    { value: score },
    { value: 100 - score },
  ];

  const color = score >= 80 ? '#2ECC71' : score >= 60 ? '#FFB347' : '#FF6B6B';
  const label = score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Needs Attention';

  return (
    <div className={`rounded-2xl p-5 shadow-card flex flex-col items-center ${dark ? 'bg-[#1A1A2E]' : 'bg-white'}`}>
      <p className={`label-small mb-3 ${dark ? '!text-gray-400' : ''}`}>Sleep Nest Comfort</p>

      {/* Gauge */}
      <div className="relative w-40 h-40">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={safeData}
              cx="50%"
              cy="50%"
              startAngle={225}
              endAngle={-45}
              innerRadius={52}
              outerRadius={68}
              dataKey="value"
              strokeWidth={0}
              isAnimationActive={true}
              animationBegin={0}
              animationDuration={1000}
            >
              <Cell fill={color} />
              <Cell fill={dark ? '#2A2A3E' : '#F0F0F5'} />
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Moon size={16} className={dark ? 'text-[#9D8CFF]' : 'text-[#6C63FF]'} />
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className={`font-dm-sans font-medium text-3xl leading-none mt-1 ${dark ? 'text-white' : 'text-[#2D3436]'}`}
          >
            {score}%
          </motion.span>
          <span className={`text-xs font-inter mt-0.5 ${dark ? 'text-gray-400' : 'text-[#636E72]'}`}>Comfort</span>
        </div>
      </div>

      {/* Status */}
      <div className="mt-2 flex items-center gap-2">
        <span
          className="w-2.5 h-2.5 rounded-full"
          style={{ backgroundColor: color }}
        />
        <span className={`text-sm font-inter font-medium ${dark ? 'text-gray-200' : 'text-[#2D3436]'}`}>{label}</span>
      </div>
    </div>
  );
}

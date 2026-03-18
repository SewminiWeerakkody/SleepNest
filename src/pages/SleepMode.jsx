import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Moon, Activity, Droplets, Volume2, Thermometer, Sun } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import NightTimeline from '../components/charts/NightTimeline';
import { tonightData, disturbances, currentReadings } from '../data/mockData';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

// Semi-circle gauge for comfort score
function SemiGauge({ score = 78, dark = true }) {
  const gaugeData = [{ value: score }, { value: 100 - score }];
  const color = score >= 80 ? '#2ECC71' : score >= 60 ? '#FFB347' : '#FF6B6B';
  const label = score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Needs Attention';

  return (
    <div className="relative flex flex-col items-center">
      <div className="relative w-48 h-28 overflow-hidden">
        <ResponsiveContainer width="100%" height={192}>
          <PieChart>
            <Pie
              data={gaugeData}
              cx="50%"
              cy="100%"
              startAngle={180}
              endAngle={0}
              innerRadius={65}
              outerRadius={88}
              dataKey="value"
              strokeWidth={0}
              animationBegin={0}
              animationDuration={1200}
            >
              <Cell fill={color} />
              <Cell fill="#2A2A4E" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <span className="font-dm-sans font-medium text-4xl text-white">{score}</span>
          <span className="text-xs font-inter text-gray-400 -mt-1">/ 100</span>
        </div>
      </div>
      <span className="text-sm font-inter font-medium mt-1" style={{ color }}>{label}</span>
    </div>
  );
}

// Status pill
function StatusPill({ icon: Icon, value, unit, status = 'safe' }) {
  const isGood = status === 'safe';
  return (
    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${
      isGood
        ? 'border-[#2ECC71] border-opacity-50 bg-[#2ECC71] bg-opacity-5 glow-safe'
        : 'border-[#FFB347] border-opacity-50 bg-[#FFB347] bg-opacity-5'
    }`}>
      <Icon size={14} className={isGood ? 'text-[#2ECC71]' : 'text-[#FFB347]'} />
      <span className="font-dm-sans font-medium text-white">{value}</span>
      <span className="text-xs text-gray-500">{unit}</span>
    </div>
  );
}

export default function SleepMode() {
  const [secondsAgo, setSecondsAgo] = useState(12);
  const navigate = useNavigate();

  useEffect(() => {
    const iv = setInterval(() => setSecondsAgo((s) => s + 1), 1000);
    return () => clearInterval(iv);
  }, []);

  const live = currentReadings;

  return (
    <div className="min-h-screen bg-[#0F0F23] text-white">
      {/* Dark header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#2A2A4E]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#9D8CFF] bg-opacity-20 flex items-center justify-center">
            <Moon size={16} className="text-[#9D8CFF]" fill="#9D8CFF" />
          </div>
          <span className="font-poppins font-semibold text-[#9D8CFF]">SleepNest</span>
          <span className="text-gray-600 text-sm">·</span>
          <span className="text-sm font-inter font-medium text-[#9D8CFF] border-b-2 border-[#9D8CFF] pb-0.5">Sleep Mode</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#2ECC71] pulse-dot" />
          <span className="text-xs font-inter text-gray-400">Monitoring Active</span>
          <button
            onClick={() => navigate('/')}
            className="ml-4 px-3 py-1.5 rounded-btn border border-gray-700 text-xs font-inter text-gray-400 hover:border-[#9D8CFF] hover:text-[#9D8CFF] transition-colors"
          >
            Exit Sleep Mode
          </button>
        </div>
      </div>

      <div className="px-4 md:px-6 py-5 space-y-5 pb-24 md:pb-6">
        {/* Status pills */}
        <div className="flex flex-wrap items-center gap-3">
          <StatusPill icon={Thermometer} value={`${live.temp}°C`} unit="temp" status="safe" />
          <StatusPill icon={Droplets} value={`${live.humidity}%`} unit="humidity" status="safe" />
          <StatusPill icon={Volume2} value={`${live.noise} dB`} unit="noise" status="safe" />
          <StatusPill icon={Sun} value={`${live.light} lux`} unit="light" status="safe" />
          <span className="text-xs font-inter text-gray-500 ml-auto">
            Last updated {secondsAgo}s ago
          </span>
        </div>

        {/* Night Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <NightTimeline data={tonightData} height={280} />
        </motion.div>

        {/* Bottom: Disturbances + Score */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Disturbance Log */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#1A1A2E] rounded-2xl p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-inter font-semibold text-sm text-gray-200">Disturbance Log</h3>
              <span className="text-xs font-inter text-gray-500">{disturbances.length} tonight</span>
            </div>

            <div className="space-y-3">
              {disturbances.map((d, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <div className="relative mt-1 flex-shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFB347] block" style={{
                      boxShadow: '0 0 8px rgba(255,179,71,0.6)'
                    }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-inter font-medium text-gray-200">{d.event}</span>
                      <span className="text-[10px] font-inter text-gray-500">{d.time}</span>
                    </div>
                    <p className="text-[11px] font-inter text-gray-500 mt-0.5">{d.detail}</p>
                  </div>
                  <span className="text-[10px] font-inter text-[#FFB347] bg-[#FFB347] bg-opacity-10 px-2 py-0.5 rounded-badge flex-shrink-0">
                    {d.duration}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-[#2A2A4E] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#2ECC71]" />
              <span className="text-xs font-inter text-gray-400">
                {disturbances.length} disturbances total tonight
              </span>
            </div>
          </motion.div>

          {/* Comfort Score + Summary */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#1A1A2E] rounded-2xl p-4 flex flex-col"
          >
            <h3 className="font-inter font-semibold text-sm text-gray-200 mb-3">Tonight's Score</h3>

            <SemiGauge score={live.comfort} />

            <div className="grid grid-cols-3 gap-2 mt-4">
              {[
                { label: 'Avg Temp', value: '22.8°C' },
                { label: 'Avg Humidity', value: '56%' },
                { label: 'Noise Spikes', value: `${disturbances.length}` },
              ].map(({ label, value }) => (
                <div key={label} className="text-center bg-[#0F0F23] rounded-xl py-2">
                  <p className="font-dm-sans font-medium text-white text-sm">{value}</p>
                  <p className="text-[10px] font-inter text-gray-500 mt-0.5">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-[#9D8CFF] bg-opacity-10 rounded-xl border border-[#9D8CFF] border-opacity-20">
              <p className="text-xs font-inter text-[#9D8CFF]">
                💜 Baby Leo has been sleeping well. Room conditions are stable and comfortable.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Thermometer, Volume2, Sun, Bell, Music, Lightbulb, Activity, Moon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import StatusBanner from '../components/cards/StatusBanner';
import ComfortGauge from '../components/cards/ComfortGauge';
import TemperatureTrend from '../components/charts/TemperatureTrend';
import NoiseTrend from '../components/charts/NoiseTrend';
import { currentReadings, last6hData, timelineEvents, smartInsights } from '../data/mockData';

// ─── Room Condition Card ─────────────────────────────────────
function ConditionCard({ icon: Icon, label, value, subtext, bgClass, iconBg, iconColor, drillPath }) {
  const navigate = useNavigate();
  return (
    <motion.div
      whileHover={{ scale: 1.03, boxShadow: '0 4px 16px rgba(108,99,255,0.12)' }}
      onClick={() => drillPath && navigate(drillPath)}
      className={`rounded-2xl p-3.5 cursor-pointer transition-all ${bgClass}`}
    >
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${iconBg}`}>
        <Icon size={16} className={iconColor} />
      </div>
      <p className="font-dm-sans font-medium text-xl text-[#2D3436]">{value}</p>
      <p className="label-small mt-0.5">{label}</p>
      {subtext && <p className="text-xs font-inter text-[#636E72] mt-0.5">{subtext}</p>}
    </motion.div>
  );
}

// ─── Timeline Dot Item ───────────────────────────────────────
function TimelineItem({ event, isLast }) {
  const iconMap = { 'volume2': Volume2, 'activity': Activity, 'info': Bell, 'moon': Moon };
  const Icon = iconMap[event.icon] || Bell;
  return (
    <div className="flex gap-3 relative">
      {/* Line */}
      {!isLast && (
        <div className="absolute left-[7px] top-5 bottom-0 w-0.5 border-l-2 border-dashed border-gray-200" />
      )}
      {/* Dot */}
      <div
        className="mt-0.5 w-3.5 h-3.5 rounded-full flex-shrink-0 border-2 border-white shadow z-10"
        style={{ backgroundColor: event.dot }}
      />
      {/* Content */}
      <div className="pb-4 flex-1 min-w-0">
        <div className="flex items-start gap-2">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: event.dot + '25' }}
          >
            <Icon size={12} style={{ color: event.dot }} />
          </div>
          <div>
            <p className="text-xs font-inter font-medium text-[#2D3436]">{event.label}</p>
            <p className="text-[11px] font-inter text-[#636E72]">{event.time}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Quick Action Button ─────────────────────────────────────
function QuickAction({ icon: Icon, label, bgClass, iconColor }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className={`flex flex-col items-center gap-1.5 rounded-2xl p-3 min-w-0 transition-all ${bgClass}`}
    >
      <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-white bg-opacity-60">
        <Icon size={18} className={iconColor} />
      </div>
      <span className="text-xs font-inter font-medium text-[#2D3436]">{label}</span>
    </motion.button>
  );
}

// ─── Main Overview Page ──────────────────────────────────────
const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.35 } }),
};

export default function Overview() {
  const [lastUpdated, setLastUpdated] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setLastUpdated((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const liveData = currentReadings;

  return (
    <div className="space-y-5">
      {/* Live indicator */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#2ECC71] pulse-dot" />
          <span className="text-xs font-inter text-[#636E72]">
            Last updated {lastUpdated}s ago
          </span>
        </div>
        <span className="label-small">March 17, 2026</span>
      </div>

      {/* ── ROW 1: Status + Gauge + Conditions ──────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Status Banner */}
        <motion.div custom={0} variants={cardVariants} initial="hidden" animate="visible">
          <StatusBanner babyName="Leo" status="safe" comfortScore={liveData.comfort} />
        </motion.div>

        {/* Comfort Gauge */}
        <motion.div custom={1} variants={cardVariants} initial="hidden" animate="visible">
          <ComfortGauge score={liveData.comfort} />
        </motion.div>

        {/* Room Conditions */}
        <motion.div custom={2} variants={cardVariants} initial="hidden" animate="visible">
          <div className="bg-white rounded-2xl p-4 shadow-card h-full">
            <p className="label-small mb-3">Current Room Conditions</p>
            <div className="grid grid-cols-2 gap-2">
              <ConditionCard
                icon={Thermometer}
                label="Temperature"
                value={`${liveData.temp}°C`}
                bgClass="bg-[#EEF0FF]"
                iconBg="bg-[#6C63FF] bg-opacity-15"
                iconColor="text-[#6C63FF]"
                drillPath="/trends"
              />
              <ConditionCard
                icon={Volume2}
                label="Noise Level"
                value={`${liveData.noise} dB`}
                bgClass="bg-[#EEF0FF]"
                iconBg="bg-[#6C63FF] bg-opacity-15"
                iconColor="text-[#6C63FF]"
                drillPath="/trends"
              />
              <ConditionCard
                icon={Moon}
                label="Light Level"
                value="Very Low"
                subtext={`${liveData.light} lux`}
                bgClass="bg-[#FFEEEE]"
                iconBg="bg-[#FFB347] bg-opacity-20"
                iconColor="text-[#FFB347]"
                drillPath="/trends"
              />
              <div className="rounded-2xl p-3.5 bg-[#F8F9FE] border border-gray-100">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center mb-2 bg-gray-100">
                  <Bell size={16} className="text-[#636E72]" />
                </div>
                <p className="text-sm font-inter font-medium text-[#2D3436]">Alerts</p>
                <p className="label-small mt-0.5">Live Status</p>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  <span className="text-[10px] px-2 py-0.5 rounded-badge bg-[#FFB347] bg-opacity-20 text-[#D4882A] font-inter">High Noise</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-badge bg-[#4ECDC4] bg-opacity-20 text-[#4ECDC4] font-inter">Temp OK</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── ROW 2: Charts + Timeline + Insights ─────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Trend Charts */}
        <motion.div custom={3} variants={cardVariants} initial="hidden" animate="visible">
          <div className="bg-white rounded-2xl p-4 shadow-card space-y-4">
            <p className="font-inter font-semibold text-sm text-[#2D3436]">Trend Charts</p>
            <TemperatureTrend data={last6hData} height={130} />
            <div className="border-t border-gray-100 pt-4">
              <NoiseTrend data={last6hData} height={130} />
            </div>
          </div>
        </motion.div>

        {/* Gentle Timeline */}
        <motion.div custom={4} variants={cardVariants} initial="hidden" animate="visible">
          <div className="bg-white rounded-2xl p-4 shadow-card h-full">
            <p className="font-inter font-semibold text-sm text-[#2D3436] mb-4">Gentle Timeline</p>
            <div className="space-y-0 overflow-y-auto max-h-80">
              {timelineEvents.slice(0, 6).map((event, i) => (
                <TimelineItem
                  key={i}
                  event={event}
                  isLast={i === Math.min(timelineEvents.length - 1, 5)}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Smart Insights + Quick Actions */}
        <motion.div custom={5} variants={cardVariants} initial="hidden" animate="visible">
          <div className="space-y-4 h-full flex flex-col">
            {/* Smart Insights */}
            <div className="bg-white rounded-2xl p-4 shadow-card flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#FFB347]" />
                <p className="font-inter font-semibold text-sm text-[#2D3436]">Smart Insights</p>
              </div>
              <ul className="space-y-2">
                {smartInsights.map((insight, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.08 }}
                    className="flex items-start gap-2 text-xs font-inter text-[#636E72]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6C63FF] mt-1.5 flex-shrink-0" />
                    {insight}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl p-4 shadow-card">
              <p className="font-inter font-semibold text-sm text-[#2D3436] mb-3">Caregiver Quick-Actions</p>
              <div className="grid grid-cols-3 gap-2">
                <QuickAction icon={Music} label="Lullabies" bgClass="bg-[#FFE8E8]" iconColor="text-[#FF6B6B]" />
                <QuickAction icon={Lightbulb} label="Lights" bgClass="bg-[#FFFDE8]" iconColor="text-[#FFB347]" />
                <QuickAction icon={Thermometer} label="Temp Check" bgClass="bg-[#E8F4FF]" iconColor="text-[#6C63FF]" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

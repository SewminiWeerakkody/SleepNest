import { motion } from 'framer-motion';
import Badge from '../common/Badge';

const signalBars = (strength) => {
  return Array.from({ length: 4 }, (_, i) => (
    <div
      key={i}
      className={`w-1.5 rounded-sm transition-all ${
        i < strength
          ? strength >= 3 ? 'bg-[#2ECC71]' : strength === 2 ? 'bg-[#FFB347]' : 'bg-[#FF6B6B]'
          : 'bg-gray-200'
      }`}
      style={{ height: `${(i + 1) * 4 + 4}px` }}
    />
  ));
};

export default function SensorCard({ sensor, index = 0 }) {
  const statusType = sensor.status === 'online' ? 'safe' : sensor.status === 'degraded' ? 'warning' : 'danger';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.01, boxShadow: '0 4px 16px rgba(108,99,255,0.10)' }}
      className="bg-white rounded-2xl p-4 shadow-card"
    >
      <div className="flex items-start justify-between">
        <div>
          <h4 className="font-inter font-semibold text-sm text-[#2D3436]">{sensor.name}</h4>
          <p className="text-xs font-inter text-[#636E72] mt-0.5">{sensor.label}</p>
        </div>
        <Badge type={statusType} className="capitalize">{sensor.status}</Badge>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div>
          <p className="label-small">Last Seen</p>
          <p className="text-sm font-inter font-medium text-[#2D3436] mt-0.5">{sensor.lastSeen}</p>
        </div>
        <div>
          <p className="label-small">Uptime</p>
          <p className="text-sm font-inter font-medium text-[#2D3436] mt-0.5">{sensor.uptime}%</p>
        </div>
      </div>

      {/* Uptime bar */}
      <div className="mt-3">
        <div className="h-1.5 rounded-full bg-gray-100">
          <div
            className={`h-full rounded-full transition-all ${
              sensor.uptime >= 95 ? 'bg-[#2ECC71]' : sensor.uptime >= 90 ? 'bg-[#FFB347]' : 'bg-[#FF6B6B]'
            }`}
            style={{ width: `${sensor.uptime}%` }}
          />
        </div>
      </div>

      {/* Signal strength */}
      <div className="mt-3 flex items-center gap-3">
        <p className="label-small">Signal</p>
        <div className="flex items-end gap-0.5">
          {signalBars(sensor.signal)}
        </div>
      </div>
    </motion.div>
  );
}

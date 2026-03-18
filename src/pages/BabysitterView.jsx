import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, XCircle, Thermometer, Droplets, Volume2, Sun, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { currentReadings } from '../data/mockData';

const statusConfig = {
  safe: {
    bg: 'bg-[#2ECC71]',
    bgLight: 'bg-[#F0FFF7]',
    border: 'border-[#2ECC71]',
    icon: CheckCircle,
    text: 'Room is Safe',
    subtext: 'All conditions are within safe range',
    color: '#2ECC71',
  },
  warning: {
    bg: 'bg-[#FFB347]',
    bgLight: 'bg-[#FFFBF0]',
    border: 'border-[#FFB347]',
    icon: AlertTriangle,
    text: 'Check Required',
    subtext: 'One or more conditions need attention',
    color: '#FFB347',
  },
  danger: {
    bg: 'bg-[#FF6B6B]',
    bgLight: 'bg-[#FFF5F5]',
    border: 'border-[#FF6B6B]',
    icon: XCircle,
    text: 'Action Needed',
    subtext: 'Please check on baby immediately',
    color: '#FF6B6B',
  },
};

const sensorChecks = [
  {
    key: 'temp',
    icon: Thermometer,
    label: 'Temp',
    getValue: (r) => `${r.temp}°C`,
    isOk: (r) => r.temp >= 20 && r.temp <= 26,
  },
  {
    key: 'humidity',
    icon: Droplets,
    label: 'Humidity',
    getValue: (r) => `${r.humidity}%`,
    isOk: (r) => r.humidity >= 45 && r.humidity <= 60,
  },
  {
    key: 'noise',
    icon: Volume2,
    label: 'Noise',
    getValue: (r) => `${r.noise} dB`,
    isOk: (r) => r.noise <= 55,
  },
  {
    key: 'light',
    icon: Sun,
    label: 'Light',
    getValue: (r) => `${r.light} lux`,
    isOk: (r) => r.light <= 15,
  },
];

export default function BabysitterView() {
  const navigate = useNavigate();
  const live = currentReadings;

  const allOk = sensorChecks.every((s) => s.isOk(live));
  const hasWarning = !allOk && sensorChecks.filter((s) => !s.isOk(live)).length < 3;
  const roomStatus = allOk ? 'safe' : hasWarning ? 'warning' : 'danger';
  const config = statusConfig[roomStatus];
  const StatusIcon = config.icon;

  // Find the issue if warning/danger
  const issues = sensorChecks.filter((s) => !s.isOk(live));

  return (
    <div className={`min-h-screen ${config.bgLight} flex flex-col items-center justify-center p-6`}>
      {/* Back button */}
      <button
        onClick={() => navigate('/')}
        className="absolute top-5 left-5 flex items-center gap-2 text-sm font-inter text-[#636E72] hover:text-[#2D3436] transition-colors"
      >
        <ChevronLeft size={18} />
        Full Dashboard
      </button>

      <div className="w-full max-w-sm space-y-6">
        {/* Main status card */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className={`${config.bgLight} border-2 ${config.border} rounded-[28px] p-8 flex flex-col items-center text-center shadow-lg`}
        >
          {/* Status circle */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className={`w-28 h-28 rounded-full ${config.bg} flex items-center justify-center shadow-lg mb-5`}
          >
            <StatusIcon size={52} className="text-white" />
          </motion.div>

          <h1 className="font-poppins font-bold text-3xl text-[#2D3436] leading-tight">
            {config.text}
          </h1>
          <p className="text-base font-inter text-[#636E72] mt-2 leading-relaxed">
            {config.subtext}
          </p>

          {/* Warning message */}
          {roomStatus !== 'safe' && issues.length > 0 && (
            <div className={`mt-4 p-3 rounded-2xl ${roomStatus === 'warning' ? 'bg-[#FFB347] bg-opacity-15' : 'bg-[#FF6B6B] bg-opacity-15'} w-full`}>
              <p className="text-sm font-inter font-medium text-[#2D3436]">
                {issues[0].label} is {issues[0].isOk(live) ? 'OK' : 'outside safe range'}: {issues[0].getValue(live)}
              </p>
              <p className="text-xs font-inter text-[#636E72] mt-1">
                {roomStatus === 'warning' ? 'Monitor the situation' : 'Please take action immediately'}
              </p>
            </div>
          )}
        </motion.div>

        {/* Sensor status dots */}
        <div className="bg-white rounded-2xl p-5 shadow-card">
          <div className="grid grid-cols-4 gap-3">
            {sensorChecks.map(({ key, icon: Icon, label, getValue, isOk }) => {
              const ok = isOk(live);
              return (
                <div key={key} className="flex flex-col items-center gap-2">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${ok ? 'bg-[#2ECC71] bg-opacity-10' : 'bg-[#FFB347] bg-opacity-10'}`}>
                    <Icon size={20} className={ok ? 'text-[#2ECC71]' : 'text-[#FFB347]'} />
                  </div>
                  <span className={`w-3 h-3 rounded-full ${ok ? 'bg-[#2ECC71]' : 'bg-[#FFB347]'}`} />
                  <span className="text-[11px] font-inter text-[#636E72] text-center leading-tight">{label}</span>
                  <span className="text-xs font-inter font-medium text-[#2D3436]">{getValue(live)}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dismiss button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className={`w-full py-5 rounded-2xl ${config.bg} text-white font-poppins font-semibold text-xl shadow-lg min-h-[66px]`}
        >
          Got it ✓
        </motion.button>

        {/* Baby sleep info */}
        <div className="bg-white rounded-2xl p-4 shadow-card text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="text-lg">🌙</span>
            <span className="font-inter font-medium text-sm text-[#2D3436]">Baby sleeping since 9:00 PM</span>
          </div>
          <div className="flex items-center justify-center gap-4 text-xs font-inter text-[#636E72]">
            <span>⏱ 2h 50m</span>
            <span>·</span>
            <span>🔔 3 disturbances</span>
            <span>·</span>
            <span>😴 Deep sleep</span>
          </div>
        </div>
      </div>
    </div>
  );
}

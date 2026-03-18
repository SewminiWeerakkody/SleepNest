import { motion } from 'framer-motion';
import { Moon, Sparkles } from 'lucide-react';

export default function StatusBanner({ babyName = 'Leo', status = 'safe', comfortScore = 92 }) {
  const isSafe = status === 'safe';
  const bgGradient = isSafe
    ? 'from-[#2ECC71] via-[#27AE60] to-[#2ECC71]'
    : status === 'warning'
    ? 'from-[#FFB347] to-[#F39C12]'
    : 'from-[#FF6B6B] to-[#E74C3C]';

  const statusText = isSafe ? 'Deeply Resting' : status === 'warning' ? 'Light Sleep' : 'Disturbed';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className={`bg-gradient-to-br ${bgGradient} rounded-2xl p-5 text-white shadow-card relative overflow-hidden`}
    >
      {/* Background decoration */}
      <div className="absolute top-2 right-4 opacity-20">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="38" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="40" cy="40" r="24" stroke="white" strokeWidth="1" />
        </svg>
      </div>

      {/* Stars */}
      <div className="absolute top-3 right-16 text-white text-opacity-60">
        <span className="text-lg">✦</span>
      </div>
      <div className="absolute bottom-5 right-8 text-white text-opacity-40">
        <span className="text-sm">✦</span>
      </div>

      {/* Content */}
      <div className="flex items-start gap-3 relative z-10">
        <div className="w-10 h-10 rounded-full bg-white bg-opacity-25 flex items-center justify-center flex-shrink-0">
          <Moon size={20} fill="white" className="text-white" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-inter uppercase tracking-widest text-white text-opacity-80 mb-0.5">Baby {babyName}</p>
          <h3 className="font-poppins font-semibold text-lg leading-tight">
            is {statusText}
          </h3>
          <div className="flex items-center gap-1.5 mt-1">
            <Sparkles size={12} className="text-white text-opacity-80" />
            <span className="text-xs font-inter text-white text-opacity-90">Room conditions optimal</span>
          </div>
        </div>
      </div>

      {/* Comfort score */}
      <div className="mt-4 relative z-10">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-inter text-white text-opacity-80">Comfort Score</span>
          <span className="font-dm-sans font-medium text-xl">{comfortScore}%</span>
        </div>
        <div className="h-2 bg-white bg-opacity-30 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${comfortScore}%` }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-full bg-white rounded-full"
          />
        </div>
      </div>
    </motion.div>
  );
}

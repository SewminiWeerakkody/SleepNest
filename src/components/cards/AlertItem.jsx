import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, AlertCircle, AlertTriangle, Info } from 'lucide-react';
import Badge from '../common/Badge';

const severityIcon = {
  High: { Icon: AlertCircle, color: 'text-[#FF6B6B]' },
  Medium: { Icon: AlertTriangle, color: 'text-[#FFB347]' },
  Low: { Icon: Info, color: 'text-[#2ECC71]' },
};

const severityBadge = {
  High: 'danger',
  Medium: 'warning',
  Low: 'safe',
};

export default function AlertItem({ alert, index = 0 }) {
  const [expanded, setExpanded] = useState(false);
  const { Icon, color } = severityIcon[alert.severity] || severityIcon.Low;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      {/* Main row */}
      <div
        onClick={() => setExpanded(!expanded)}
        className={`grid items-center gap-2 px-4 py-3 cursor-pointer hover:bg-[#F8F9FE] transition-colors ${
          index % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'
        }`}
        style={{ gridTemplateColumns: '80px 100px 80px 80px 70px 80px 1fr 24px' }}
      >
        <span className="text-xs font-inter text-[#636E72] whitespace-nowrap">{alert.time}</span>
        <span className="text-xs font-inter font-medium text-[#2D3436]">{alert.type}</span>
        <span className="text-xs font-inter text-[#636E72]">{alert.sensor}</span>
        <span className="text-xs font-inter font-medium text-[#2D3436]">{alert.value}</span>
        <span className="text-xs font-inter text-[#636E72]">{alert.duration}</span>
        <div className="flex items-center gap-1.5">
          <Icon size={13} className={color} />
          <Badge type={severityBadge[alert.severity]}>{alert.severity}</Badge>
        </div>
        <span className="text-xs font-inter text-[#6C63FF] truncate">{alert.action}</span>
        <ChevronDown
          size={14}
          className={`text-[#636E72] transition-transform ${expanded ? 'rotate-180' : ''}`}
        />
      </div>

      {/* Expanded detail */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 py-3 bg-[#F0F0FF] border-l-4 border-[#6C63FF] mx-4 mb-2 rounded-r-xl">
              <div className="grid grid-cols-2 gap-4 text-xs font-inter">
                <div>
                  <p className="text-[#636E72] uppercase tracking-wider mb-1">Cause</p>
                  <p className="text-[#2D3436] font-medium">{alert.cause}</p>
                </div>
                <div>
                  <p className="text-[#636E72] uppercase tracking-wider mb-1">Recommendation</p>
                  <p className="text-[#2D3436] font-medium">{alert.recommendation}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-2 pt-2 border-t border-[#6C63FF] border-opacity-20">
                <span className={`w-2 h-2 rounded-full ${alert.resolved ? 'bg-[#2ECC71]' : 'bg-[#FFB347]'}`} />
                <span className="text-[#636E72]">Status: {alert.resolved ? 'Resolved' : 'Active'}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

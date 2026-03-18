import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function KPICard({
  icon: Icon,
  label,
  value,
  unit = '',
  status = 'safe',
  trend,
  bgClass = '',
  drillPath,
  dark = false,
  iconColor,
}) {
  const navigate = useNavigate();

  const statusColors = {
    safe: 'text-[#2ECC71]',
    warning: 'text-[#FFB347]',
    danger: 'text-[#FF6B6B]',
    info: 'text-[#6C63FF]',
  };

  const handleClick = () => {
    if (drillPath) navigate(drillPath);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, boxShadow: '0 4px 16px rgba(108,99,255,0.12)' }}
      transition={{ duration: 0.2 }}
      onClick={handleClick}
      className={`rounded-2xl p-4 flex flex-col gap-2 shadow-card cursor-pointer transition-all
        ${dark ? 'bg-[#1A1A2E] text-white' : 'bg-white text-[#2D3436]'}
        ${bgClass}
        ${drillPath ? 'hover:shadow-card-hover' : ''}
      `}
    >
      <div className="flex items-center justify-between">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center bg-opacity-15
          ${status === 'safe' ? 'bg-[#2ECC71] bg-opacity-15' : ''}
          ${status === 'warning' ? 'bg-[#FFB347] bg-opacity-15' : ''}
          ${status === 'danger' ? 'bg-[#FF6B6B] bg-opacity-15' : ''}
          ${status === 'info' ? 'bg-[#6C63FF] bg-opacity-15' : ''}
        `}>
          {Icon && <Icon size={18} className={iconColor || statusColors[status]} />}
        </div>
        {trend && (
          <span className={`text-xs font-inter ${trend > 0 ? 'text-[#FF6B6B]' : 'text-[#2ECC71]'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}
          </span>
        )}
      </div>
      <div>
        <div className="flex items-baseline gap-1">
          <span className="font-dm-sans font-medium text-2xl">{value}</span>
          <span className={`text-sm font-inter ${dark ? 'text-gray-400' : 'text-[#636E72]'}`}>{unit}</span>
        </div>
        <p className={`label-small mt-0.5 ${dark ? '!text-gray-400' : ''}`}>{label}</p>
      </div>
    </motion.div>
  );
}

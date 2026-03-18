import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

export default function History() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl p-10 shadow-card max-w-sm w-full"
      >
        <div className="w-16 h-16 rounded-2xl bg-[#6C63FF] bg-opacity-10 flex items-center justify-center mx-auto mb-4">
          <Clock size={28} className="text-[#6C63FF]" />
        </div>
        <h2 className="font-poppins font-semibold text-xl text-[#2D3436]">History Coming Soon</h2>
        <p className="text-sm font-inter text-[#636E72] mt-2">
          Historical data logs and export features will be available here.
        </p>
      </motion.div>
    </div>
  );
}

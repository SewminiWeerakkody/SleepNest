import { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, ChevronLeft, ChevronRight, Save } from 'lucide-react';
import AlertItem from '../components/cards/AlertItem';
import ThresholdSlider from '../components/common/ThresholdSlider';
import { alertHistory, defaultThresholds } from '../data/mockData';

const PAGE_SIZE = 7;

export default function Alerts() {
  const [filterType, setFilterType] = useState('All');
  const [page, setPage] = useState(1);
  const [thresholds, setThresholds] = useState(defaultThresholds);
  const [saved, setSaved] = useState(false);

  const types = ['All', 'Noise', 'Temperature', 'Humidity', 'Light', 'Motion'];

  const filtered = filterType === 'All'
    ? alertHistory
    : alertHistory.filter((a) => a.type === filterType);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateThreshold = (key, field, value) => {
    setThresholds((prev) => ({
      ...prev,
      [key]: { ...prev[key], [field]: value },
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
      {/* ── Alert History Table (65%) ─────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="lg:col-span-3 bg-white rounded-2xl shadow-card overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="font-poppins font-semibold text-base text-[#2D3436]">Alert History</h2>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-[#636E72]" />
            <select
              value={filterType}
              onChange={(e) => { setFilterType(e.target.value); setPage(1); }}
              className="text-sm font-inter border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:border-[#6C63FF] text-[#2D3436] bg-white"
            >
              {types.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>

        {/* Table header */}
        <div
          className="grid px-4 py-2 bg-[#F8F9FE] border-b border-gray-100 text-[11px] uppercase tracking-wider font-inter text-[#636E72]"
          style={{ gridTemplateColumns: '80px 100px 80px 80px 70px 80px 1fr 24px' }}
        >
          <span>Time</span>
          <span>Type</span>
          <span>Sensor</span>
          <span>Value</span>
          <span>Duration</span>
          <span>Severity</span>
          <span>Action</span>
          <span />
        </div>

        {/* Rows */}
        <div>
          {pageData.map((alert, i) => (
            <AlertItem key={alert.id} alert={alert} index={i} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
          <span className="text-xs font-inter text-[#636E72]">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} alerts
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-[#636E72] hover:bg-[#F8F9FE] disabled:opacity-40 transition-colors"
            >
              <ChevronLeft size={14} />
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-7 h-7 rounded-lg text-xs font-inter transition-all ${
                  page === p
                    ? 'bg-[#6C63FF] text-white font-medium'
                    : 'text-[#636E72] hover:bg-[#F8F9FE]'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-[#636E72] hover:bg-[#F8F9FE] disabled:opacity-40 transition-colors"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* ── Threshold Config (35%) ────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="lg:col-span-2 space-y-3"
      >
        <div className="bg-white rounded-2xl px-5 py-4 shadow-card">
          <h2 className="font-poppins font-semibold text-base text-[#2D3436]">Alert Thresholds</h2>
          <p className="text-xs font-inter text-[#636E72] mt-0.5">Configure sensor alert ranges</p>
        </div>

        <ThresholdSlider
          label="Temperature"
          min={thresholds.temperature.min}
          max={thresholds.temperature.max}
          value={thresholds.temperature.safeMax}
          safeMin={thresholds.temperature.safeMin}
          safeMax={thresholds.temperature.safeMax}
          unit="°C"
          dual
          onChange={(v) => updateThreshold('temperature', 'safeMax', v)}
          duration={thresholds.temperature.duration}
          onDurationChange={(v) => updateThreshold('temperature', 'duration', v)}
        />

        <ThresholdSlider
          label="Humidity"
          min={thresholds.humidity.min}
          max={thresholds.humidity.max}
          value={thresholds.humidity.safeMax}
          safeMin={thresholds.humidity.safeMin}
          safeMax={thresholds.humidity.safeMax}
          unit="%"
          dual
          onChange={(v) => updateThreshold('humidity', 'safeMax', v)}
          duration={thresholds.humidity.duration}
          onDurationChange={(v) => updateThreshold('humidity', 'duration', v)}
        />

        <ThresholdSlider
          label="Noise Level"
          min={20}
          max={90}
          value={thresholds.noise.threshold}
          safeMin={20}
          safeMax={thresholds.noise.threshold}
          unit=" dB"
          onChange={(v) => updateThreshold('noise', 'threshold', v)}
          duration={thresholds.noise.duration}
          onDurationChange={(v) => updateThreshold('noise', 'duration', v)}
        />

        <ThresholdSlider
          label="Light Level"
          min={0}
          max={50}
          value={thresholds.light.threshold}
          safeMin={0}
          safeMax={thresholds.light.threshold}
          unit=" lux"
          onChange={(v) => updateThreshold('light', 'threshold', v)}
          nightOnly={thresholds.light.nightOnly}
          onNightOnlyChange={(v) => updateThreshold('light', 'nightOnly', v)}
        />

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          className={`w-full py-3 rounded-btn font-inter font-medium text-sm flex items-center justify-center gap-2 transition-all ${
            saved
              ? 'bg-[#2ECC71] text-white'
              : 'bg-[#6C63FF] text-white hover:bg-opacity-90'
          }`}
        >
          <Save size={15} />
          {saved ? 'Settings Saved!' : 'Save Settings'}
        </motion.button>
      </motion.div>
    </div>
  );
}

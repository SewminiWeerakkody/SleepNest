import { useState } from 'react';

export default function ThresholdSlider({
  label,
  min,
  max,
  value,
  safeMin,
  safeMax,
  unit,
  dual = false,
  onChange,
  duration,
  onDurationChange,
  nightOnly,
  onNightOnlyChange,
}) {
  const percent = (v) => ((v - min) / (max - min)) * 100;

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 space-y-3 shadow-card">
      <div className="flex items-center justify-between">
        <span className="font-inter font-medium text-sm text-[#2D3436]">{label}</span>
        <span className="text-xs font-inter text-[#636E72]">
          {dual ? `${safeMin}${unit} – ${safeMax}${unit}` : `≤ ${value}${unit}`}
        </span>
      </div>

      {/* Slider track */}
      <div className="relative h-5 flex items-center">
        <div className="absolute w-full h-2 rounded-full bg-gray-200">
          {/* Safe range highlight */}
          {dual && (
            <div
              className="absolute h-full rounded-full bg-[#2ECC71] bg-opacity-30"
              style={{ left: `${percent(safeMin)}%`, width: `${percent(safeMax) - percent(safeMin)}%` }}
            />
          )}
          {/* Filled portion */}
          <div
            className="absolute h-full rounded-full bg-[#6C63FF] bg-opacity-60"
            style={{ width: `${percent(dual ? safeMax : value)}%` }}
          />
        </div>

        {/* Thumb */}
        <input
          type="range"
          min={min}
          max={max}
          value={dual ? safeMax : value}
          onChange={(e) => onChange && onChange(parseFloat(e.target.value))}
          className="absolute w-full h-2 opacity-0 cursor-pointer"
        />
        <div
          className="absolute w-4 h-4 rounded-full bg-[#6C63FF] shadow border-2 border-white pointer-events-none"
          style={{ left: `calc(${percent(dual ? safeMax : value)}% - 8px)` }}
        />
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#636E72] font-inter">
        <span>{min}{unit}</span>
        <span className="text-[#2ECC71] font-medium">Safe: {safeMin ?? ''}{dual ? `–${safeMax}` : ''}{unit}</span>
        <span>{max}{unit}</span>
      </div>

      {/* Duration */}
      {onDurationChange !== undefined && (
        <div className="flex items-center gap-2 pt-1 border-t border-gray-100">
          <span className="text-xs font-inter text-[#636E72]">Alert if exceeded for &gt;</span>
          <input
            type="number"
            value={duration}
            onChange={(e) => onDurationChange(parseInt(e.target.value))}
            className="w-16 text-center text-sm font-inter border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:border-[#6C63FF]"
          />
          <span className="text-xs font-inter text-[#636E72]">seconds</span>
        </div>
      )}

      {/* Night only toggle */}
      {onNightOnlyChange !== undefined && (
        <div className="flex items-center justify-between pt-1 border-t border-gray-100">
          <span className="text-xs font-inter text-[#636E72]">Only during 9PM–6AM</span>
          <button
            onClick={() => onNightOnlyChange(!nightOnly)}
            className={`relative w-10 h-5 rounded-full transition-colors ${nightOnly ? 'bg-[#6C63FF]' : 'bg-gray-200'}`}
          >
            <span
              className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${nightOnly ? 'translate-x-5' : 'translate-x-0.5'}`}
            />
          </button>
        </div>
      )}
    </div>
  );
}

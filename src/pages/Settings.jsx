import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Bell, User, Info, Shield, Wifi } from 'lucide-react';
import SensorCard from '../components/cards/SensorCard';
import { deviceStatus } from '../data/mockData';

const menuItems = [
  { id: 'devices', icon: Cpu, label: 'Device Status' },
  { id: 'alerts', icon: Bell, label: 'Alert Settings' },
  { id: 'profile', icon: User, label: 'User Profile' },
  { id: 'about', icon: Info, label: 'About' },
];

function AlertSettingsPanel() {
  const [settings, setSettings] = useState({
    pushNotifications: true,
    emailAlerts: false,
    soundAlarm: true,
    vibration: true,
    quietHours: true,
    quietStart: '22:00',
    quietEnd: '07:00',
  });

  const toggle = (key) => setSettings((s) => ({ ...s, [key]: !s[key] }));

  return (
    <div className="space-y-4">
      <h2 className="font-poppins font-semibold text-lg text-[#2D3436]">Alert Settings</h2>
      <div className="bg-white rounded-2xl p-5 shadow-card space-y-4">
        {[
          { key: 'pushNotifications', label: 'Push Notifications', desc: 'Receive alerts on your device' },
          { key: 'emailAlerts', label: 'Email Alerts', desc: 'Get a summary via email' },
          { key: 'soundAlarm', label: 'Sound Alarm', desc: 'Play sound when alert triggers' },
          { key: 'vibration', label: 'Vibration', desc: 'Vibrate on critical alerts' },
          { key: 'quietHours', label: 'Quiet Hours Mode', desc: 'Suppress non-critical alerts' },
        ].map(({ key, label, desc }) => (
          <div key={key} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
            <div>
              <p className="text-sm font-inter font-medium text-[#2D3436]">{label}</p>
              <p className="text-xs font-inter text-[#636E72] mt-0.5">{desc}</p>
            </div>
            <button
              onClick={() => toggle(key)}
              className={`relative w-11 h-6 rounded-full transition-colors ${settings[key] ? 'bg-[#6C63FF]' : 'bg-gray-200'}`}
            >
              <span
                className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${settings[key] ? 'translate-x-6' : 'translate-x-1'}`}
              />
            </button>
          </div>
        ))}
      </div>

      {settings.quietHours && (
        <div className="bg-white rounded-2xl p-5 shadow-card">
          <p className="font-inter font-medium text-sm text-[#2D3436] mb-3">Quiet Hours Range</p>
          <div className="flex items-center gap-4">
            <div>
              <label className="label-small block mb-1">Start</label>
              <input type="time" value={settings.quietStart} onChange={(e) => setSettings((s) => ({ ...s, quietStart: e.target.value }))}
                className="border border-gray-200 rounded-btn px-3 py-1.5 text-sm font-inter focus:outline-none focus:border-[#6C63FF]" />
            </div>
            <span className="text-[#636E72] font-inter">to</span>
            <div>
              <label className="label-small block mb-1">End</label>
              <input type="time" value={settings.quietEnd} onChange={(e) => setSettings((s) => ({ ...s, quietEnd: e.target.value }))}
                className="border border-gray-200 rounded-btn px-3 py-1.5 text-sm font-inter focus:outline-none focus:border-[#6C63FF]" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function UserProfilePanel() {
  return (
    <div className="space-y-4">
      <h2 className="font-poppins font-semibold text-lg text-[#2D3436]">User Profile</h2>
      <div className="bg-white rounded-2xl p-5 shadow-card">
        <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6C63FF] to-[#9D8CFF] flex items-center justify-center shadow">
            <span className="text-white text-2xl font-poppins font-bold">S</span>
          </div>
          <div>
            <h3 className="font-poppins font-semibold text-base text-[#2D3436]">Sarah Johnson</h3>
            <p className="text-sm font-inter text-[#636E72]">Primary Caregiver</p>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-2 h-2 rounded-full bg-[#2ECC71]" />
              <span className="text-xs font-inter text-[#636E72]">Online</span>
            </div>
          </div>
        </div>
        <div className="space-y-3 pt-4">
          {[
            { label: 'Email', value: 'sarah@example.com' },
            { label: 'Phone', value: '+94 77 123 4567' },
            { label: 'Baby Name', value: 'Leo Johnson' },
            { label: 'Baby Age', value: '6 months' },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="label-small">{label}</span>
              <span className="text-sm font-inter text-[#2D3436]">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AboutPanel() {
  return (
    <div className="space-y-4">
      <h2 className="font-poppins font-semibold text-lg text-[#2D3436]">About SleepNest</h2>
      <div className="bg-white rounded-2xl p-5 shadow-card space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#6C63FF] flex items-center justify-center shadow">
            <Shield size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-poppins font-semibold text-base text-[#2D3436]">SleepNest v1.0.0</h3>
            <p className="text-xs font-inter text-[#636E72]">Baby Room Comfort Monitor</p>
          </div>
        </div>
        <p className="text-sm font-inter text-[#636E72] leading-relaxed">
          SleepNest continuously monitors your baby's room environment to ensure optimal sleep conditions.
          Real-time sensor data from temperature, humidity, noise, light, and motion sensors are analyzed
          to provide a comprehensive comfort score and intelligent alerts.
        </p>
        <div className="grid grid-cols-2 gap-3 pt-2">
          {[
            { label: 'Version', value: '1.0.0' },
            { label: 'Build', value: '2026.03.17' },
            { label: 'Sensors', value: '4 Active' },
            { label: 'Uptime', value: '99.2%' },
          ].map(({ label, value }) => (
            <div key={label} className="bg-[#F8F9FE] rounded-xl p-3">
              <p className="label-small">{label}</p>
              <p className="text-sm font-inter font-medium text-[#2D3436] mt-1">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Settings() {
  const [activeSection, setActiveSection] = useState('devices');

  const panels = {
    devices: (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-poppins font-semibold text-lg text-[#2D3436]">Device Status</h2>
          <div className="flex items-center gap-2">
            <Wifi size={14} className="text-[#2ECC71]" />
            <span className="text-xs font-inter text-[#636E72]">All systems connected</span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {deviceStatus.map((s, i) => (
            <SensorCard key={s.id} sensor={s} index={i} />
          ))}
        </div>
      </div>
    ),
    alerts: <AlertSettingsPanel />,
    profile: <UserProfilePanel />,
    about: <AboutPanel />,
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
      {/* Left menu */}
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        className="md:col-span-1"
      >
        <div className="bg-white rounded-2xl shadow-card overflow-hidden sticky top-20">
          {menuItems.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-inter transition-all border-b border-gray-50 last:border-0 ${
                activeSection === id
                  ? 'bg-[#6C63FF] bg-opacity-8 text-[#6C63FF] font-medium border-l-4 border-l-[#6C63FF]'
                  : 'text-[#636E72] hover:bg-[#F8F9FE] hover:text-[#2D3436]'
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Content area */}
      <motion.div
        key={activeSection}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="md:col-span-3"
      >
        {panels[activeSection]}
      </motion.div>
    </div>
  );
}

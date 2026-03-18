import { NavLink } from 'react-router-dom';
import {
  Home, Activity, Moon, Bell, Clock, Settings,
  Baby 
} from 'lucide-react';

const navItems = [
  { path: '/', icon: Home, label: 'Overview' },
  { path: '/trends', icon: Activity, label: 'Monitoring' },
  { path: '/sleep', icon: Moon, label: 'Sleep' },
  { path: '/alerts', icon: Bell, label: 'Alerts' },
  { path: '/history', icon: Clock, label: 'History' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-white shadow-card flex flex-col z-40 border-r border-gray-100">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100">
        <div className="w-9 h-9 rounded-xl bg-[#6C63FF] flex items-center justify-center shadow-sm">
          <Moon size={18} className="text-white" fill="white" />
        </div>
        <span className="font-poppins font-semibold text-[#2D3436] text-lg tracking-tight">SleepNest</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ path, icon: Icon, label }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `nav-item ${isActive ? 'nav-item-active' : 'nav-item-inactive'}`
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
        <div className="pt-2 border-t border-gray-100">
          <NavLink
            to="/quick"
            className={({ isActive }) =>
              `nav-item ${isActive ? 'nav-item-active' : 'nav-item-inactive'}`
            }
          >
            <Baby size={18} />
            <span>Babysitter View</span>
          </NavLink>
        </div>
      </nav>

      {/* User profile */}
      <div className="px-4 py-4 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#6C63FF] to-[#9D8CFF] flex items-center justify-center">
              <span className="text-white text-sm font-poppins font-semibold">S</span>
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#2ECC71] rounded-full border-2 border-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-inter font-medium text-[#2D3436] truncate">Mom Sarah</p>
            <p className="text-xs text-[#636E72] truncate">Primary Caregiver</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

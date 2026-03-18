import { NavLink } from 'react-router-dom';
import { Home, Activity, Moon, Bell, Settings } from 'lucide-react';

const tabs = [
  { path: '/', icon: Home, label: 'Overview' },
  { path: '/trends', icon: Activity, label: 'Trends' },
  { path: '/alerts', icon: Bell, label: 'Alerts' },
  { path: '/sleep', icon: Moon, label: 'Sleep' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

export default function MobileTabBar() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 flex items-center justify-around px-2 z-50 md:hidden">
      {tabs.map(({ path, icon: Icon, label }) => (
        <NavLink
          key={path}
          to={path}
          end={path === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all min-w-[44px] ${
              isActive
                ? 'text-[#6C63FF]'
                : 'text-[#636E72] hover:text-[#6C63FF]'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <div className={`w-8 h-8 flex items-center justify-center rounded-xl transition-all ${isActive ? 'bg-[#6C63FF] bg-opacity-10' : ''}`}>
                <Icon size={20} />
              </div>
              <span className="text-[10px] font-inter font-medium">{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import MobileTabBar from './MobileTabBar';

const pageTitles = {
  '/': 'Room Comfort Dashboard',
  '/trends': 'Trends & Analytics',
  '/alerts': 'Alert Center',
  '/sleep': 'Sleep Mode',
  '/settings': 'Settings',
  '/quick': 'Babysitter View',
  '/history': 'History',
};

export default function Layout({ children }) {
  const location = useLocation();
  const isSleepMode = location.pathname === '/sleep';
  const isQuickView = location.pathname === '/quick';
  const title = pageTitles[location.pathname] || 'SleepNest';

  if (isQuickView) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <div className={`min-h-screen ${isSleepMode ? 'bg-[#0F0F23]' : 'bg-[#F8F9FE]'}`}>
      {/* Sidebar (hidden on mobile) */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="md:ml-60 flex flex-col min-h-screen">
        {!isSleepMode && <TopBar title={title} />}
        <main className={`flex-1 p-4 md:p-6 pb-20 md:pb-6 ${isSleepMode ? 'pt-0' : ''}`}>
          {children}
        </main>
      </div>

      {/* Mobile bottom tab bar */}
      <MobileTabBar />
    </div>
  );
}

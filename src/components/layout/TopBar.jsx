import { Bell, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TopBar({ title = 'Room Comfort Dashboard' }) {
  const navigate = useNavigate();

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-30">
      {/* Page Title */}
      <h1 className="font-poppins font-semibold text-xl text-[#2D3436]">{title}</h1>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Location */}
        <div className="hidden sm:flex items-center gap-1.5 bg-[#F8F9FE] px-3 py-1.5 rounded-badge border border-gray-200">
          <MapPin size={13} className="text-[#6C63FF]" />
          <span className="text-xs font-inter text-[#636E72]">Galle, Galle District</span>
        </div>

        {/* Notification bell */}
        <button
          onClick={() => navigate('/alerts')}
          className="relative w-9 h-9 rounded-full bg-[#F8F9FE] flex items-center justify-center hover:bg-[#6C63FF] hover:bg-opacity-10 transition-colors border border-gray-100"
        >
          <Bell size={17} className="text-[#636E72]" />
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#FF6B6B] rounded-full flex items-center justify-center">
            <span className="text-white text-[9px] font-bold">2</span>
          </span>
        </button>

        {/* User avatar */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#6C63FF] to-[#9D8CFF] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
          <span className="text-white text-sm font-poppins font-semibold">S</span>
        </div>
      </div>
    </header>
  );
}

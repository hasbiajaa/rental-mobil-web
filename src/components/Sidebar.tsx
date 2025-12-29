import { Car, LayoutDashboard, FileText, Users, BarChart3, UserCircle, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import logoImage from 'figma:asset/f44afbc5a2a2f8398e9c4e3ebdd3dde251b8389c.png';

type TabType = 'dashboard' | 'mobil' | 'pesanan' | 'mitra' | 'laporan' | 'profil';

interface SidebarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  currentUser: string;
  onLogout: () => void;
}

export function Sidebar({ activeTab, onTabChange, currentUser, onLogout }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard' as TabType, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'mobil' as TabType, label: 'Manajemen Mobil', icon: Car },
    { id: 'pesanan' as TabType, label: 'Manajemen Pesanan', icon: FileText },
    { id: 'mitra' as TabType, label: 'Manajemen Mitra', icon: Users },
    { id: 'laporan' as TabType, label: 'Laporan Penyewaan', icon: BarChart3 },
    { id: 'profil' as TabType, label: 'Profil', icon: UserCircle }
  ];

  return (
    <aside className="hidden lg:flex lg:flex-col w-64 bg-gradient-to-b from-blue-600 to-blue-700 text-white h-screen sticky top-0">
      {/* Logo & Brand */}
      <div className="p-6 border-b border-blue-500">
        <div className="flex items-center gap-3 mb-4">
          <img src={logoImage} alt="RentCar Management" className="w-12 h-12 object-contain bg-white rounded-lg p-1" />
          <div>
            <h2 className="font-bold text-lg">RentCar Management</h2>
            <p className="text-xs text-blue-100">Admin Panel</p>
          </div>
        </div>
        <div className="pt-3 border-t border-blue-500">
          <p className="text-xs text-blue-200">Login sebagai:</p>
          <p className="text-sm font-medium">{currentUser}</p>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-white text-blue-600 shadow-lg font-semibold'
                    : 'text-blue-50 hover:bg-blue-500 hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : ''}`} />
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-blue-500">
        <Button
          variant="outline"
          className="w-full justify-start text-white border-blue-400 hover:bg-blue-500 hover:border-blue-300"
          onClick={onLogout}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </aside>
  );
}

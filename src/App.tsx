import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { ManajemenMobil } from './components/ManajemenMobil';
import { ManajemenPesanan } from './components/ManajemenPesanan';
import { ManajemenMitra } from './components/ManajemenMitra';
import { LaporanPenyewaan } from './components/LaporanPenyewaan';
import { Profil } from './components/Profil';
import { Login } from './components/Login';
import { Breadcrumb } from './components/Breadcrumb';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from './components/ui/sheet';
import { Button } from './components/ui/button';
import { Toaster } from './components/ui/sonner';
import { initialMobils, initialPesanans, initialMitras, type Mobil, type Pesanan, type Mitra } from './lib/data';
import logoImage from 'figma:asset/f44afbc5a2a2f8398e9c4e3ebdd3dde251b8389c.png';

type TabType = 'dashboard' | 'mobil' | 'pesanan' | 'mitra' | 'laporan' | 'profil';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mobils, setMobils] = useState<Mobil[]>(initialMobils);
  const [pesanans, setPesanans] = useState<Pesanan[]>(initialPesanans);
  const [mitras, setMitras] = useState<Mitra[]>(initialMitras);

  const tabLabels = {
    dashboard: 'Dashboard',
    mobil: 'Manajemen Mobil',
    pesanan: 'Manajemen Pesanan',
    mitra: 'Manajemen Mitra',
    laporan: 'Laporan Penyewaan',
    profil: 'Profil'
  };

  const handleNavigate = (tab: 'mobil' | 'pesanan' | 'mitra' | 'laporan') => {
    setActiveTab(tab);
  };

  const handleLogin = (username: string, password: string) => {
    setIsLoggedIn(true);
    setCurrentUser(username);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser('');
    setActiveTab('dashboard');
    setIsMenuOpen(false);
  };

  // Jika belum login, tampilkan halaman login
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Top Navbar for Desktop */}
      <header className="bg-white shadow-md sticky top-0 z-30 border-b">
        <div className="px-4 lg:px-8 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Logo and Brand */}
            <div className="flex items-center gap-3">
              <img src={logoImage} alt="RentCar Management" className="w-10 h-10 lg:w-12 lg:h-12 object-contain bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-1.5" />
              <div className="hidden lg:block">
                <h2 className="font-bold text-gray-900">RentCar Management</h2>
                <p className="text-xs text-gray-500">Admin Panel</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
              {(Object.keys(tabLabels) as TabType[]).map((tabKey) => (
                <button
                  key={tabKey}
                  onClick={() => setActiveTab(tabKey)}
                  className={`px-4 py-2 rounded-lg transition-all font-medium text-sm ${
                    activeTab === tabKey
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  {tabLabels[tabKey]}
                </button>
              ))}
            </nav>

            {/* User Info and Logout - Desktop */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs text-gray-500">Login sebagai</p>
                <p className="text-sm font-medium text-gray-900">{currentUser}</p>
              </div>
              <Button 
                onClick={handleLogout}
                className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-md hover:shadow-lg transition-all"
                size="sm"
              >
                Logout
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>

              {/* Mobile Sheet Menu */}
              <SheetContent side="left" className="w-72 p-0">
                <SheetTitle className="sr-only">Menu Navigasi</SheetTitle>
                <SheetDescription className="sr-only">
                  Pilih menu untuk navigasi aplikasi
                </SheetDescription>
                <div className="p-4 border-b bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                  <div className="flex items-center gap-3 mb-2">
                    <img src={logoImage} alt="RentCar Management" className="w-12 h-12 object-contain bg-white rounded-lg p-1" />
                    <div>
                      <h2 className="font-bold">RentCar Management</h2>
                      <p className="text-sm text-blue-100">Admin Panel</p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-blue-400">
                    <p className="text-sm text-blue-100">Login sebagai:</p>
                    <p className="text-white font-medium">{currentUser}</p>
                  </div>
                </div>
                <nav className="p-2">
                  {(Object.keys(tabLabels) as TabType[]).map((tabKey) => (
                    <button
                      key={tabKey}
                      onClick={() => {
                        setActiveTab(tabKey);
                        setIsMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        activeTab === tabKey
                          ? 'bg-blue-50 text-blue-600 font-medium'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span>{tabLabels[tabKey]}</span>
                    </button>
                  ))}
                  <div className="mt-4 pt-4 border-t px-2">
                    <Button 
                      onClick={handleLogout}
                      className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-md"
                    >
                      Logout
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Breadcrumb - Desktop Only */}
        <div className="hidden lg:block px-8 pb-3">
          <Breadcrumb items={[tabLabels[activeTab]]} />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div key={activeTab} className="animate-in fade-in duration-500">
            {activeTab === 'dashboard' && <Dashboard mobils={mobils} pesanans={pesanans} onNavigate={handleNavigate} />}
            {activeTab === 'mobil' && <ManajemenMobil mobils={mobils} setMobils={setMobils} />}
            {activeTab === 'pesanan' && <ManajemenPesanan pesanans={pesanans} setPesanans={setPesanans} mobils={mobils} setMobils={setMobils} />}
            {activeTab === 'mitra' && <ManajemenMitra mitras={mitras} setMitras={setMitras} pesanans={pesanans} mobils={mobils} />}
            {activeTab === 'laporan' && <LaporanPenyewaan pesanans={pesanans} />}
            {activeTab === 'profil' && <Profil currentUser={currentUser} onLogout={handleLogout} />}
          </div>
        </div>
      </main>

      <Toaster richColors position="top-right" />
    </div>
  );
}
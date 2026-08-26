'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Calendar, Settings, Image as ImageIcon,
  LayoutDashboard, Compass, LogOut, User, Globe
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  // If on login page, render without sidebar
  if (pathname === '/admin/login') {
    return (
      <html lang="tr">
        <body className="min-h-screen bg-gray-100 font-sans antialiased text-gray-800">
          {children}
        </body>
      </html>
    );
  }

  async function handleLogout() {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      router.push('/admin/login');
      router.refresh();
    } catch {
      router.push('/admin/login');
    }
  }

  const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/galeri', label: 'Galeri Yönetimi', icon: ImageIcon, highlight: true },
    { href: '/admin/randevular', label: 'Randevu Talepleri', icon: Calendar },
    { href: '/admin/site-ayarlari', label: 'Site Ayarları', icon: Settings },
  ];

  return (
    <html lang="tr">
      <body className="min-h-screen bg-gray-100 font-sans antialiased text-gray-800">
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <aside className="w-64 bg-[#0B1D3A] text-white flex flex-col p-6 shadow-xl sticky top-0 h-screen">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-700">
              <span className="text-3xl">🪂</span>
              <div>
                <h1 className="font-bold text-base leading-tight">Yamaç Paraşütü</h1>
                <span className="text-xs text-[#7BC4E8]">Yönetim Paneli</span>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-1.5 flex-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                      isActive
                        ? 'bg-[#122B5C] text-[#4A9FD9] font-bold shadow-md border-l-4 border-[#4A9FD9]'
                        : 'text-gray-300 hover:bg-[#122B5C]/60 hover:text-white'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${item.highlight ? 'text-[#D4A96A]' : isActive ? 'text-[#4A9FD9]' : 'text-gray-400'}`} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* User & Actions footer */}
            <div className="pt-4 border-t border-gray-700 space-y-3">
              <div className="flex items-center gap-3 px-3 py-2 bg-white/5 rounded-xl text-xs text-gray-300">
                <div className="w-7 h-7 rounded-full bg-[#4A9FD9]/20 text-[#4A9FD9] flex items-center justify-center font-bold">
                  A
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white truncate">Yönetici</p>
                  <p className="text-[10px] text-gray-400">admin</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/"
                  target="_blank"
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-medium transition-colors"
                  title="Siteyi Görüntüle"
                >
                  <Globe className="w-3.5 h-3.5" />
                  Siteye Git
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-medium transition-colors"
                  title="Güvenli Çıkış"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Çıkış
                </button>
              </div>

              <div className="text-[10px] text-gray-500 text-center pt-1">
                Antalya Paragliding Admin v1.1
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 p-8 overflow-y-auto min-h-screen">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

import { useState, type ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { HamburgerButton } from './HamburgerButton';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Hamburger button for mobile */}
      <HamburgerButton onClick={openSidebar} />

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      {/* Main content area */}
      <main className="md:ml-64 min-h-screen">
        {children}
      </main>
    </div>
  );
}

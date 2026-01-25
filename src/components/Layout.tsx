import { useState, type ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { HamburgerButton } from './HamburgerButton';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: ReactNode;
  rightSidebarOpen?: boolean;
  rightSidebarContent?: ReactNode;
  onRightSidebarClose?: () => void;
}

export function Layout({
  children,
  rightSidebarOpen = false,
  rightSidebarContent,
  onRightSidebarClose,
}: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Hamburger button for mobile */}
      <HamburgerButton onClick={openSidebar} />

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      {/* Right Sidebar */}
      {rightSidebarContent}

      {/* Main content area */}
      <main
        className={cn(
          'md:ml-64 min-h-screen transition-all duration-300',
          rightSidebarOpen && 'md:mr-80 cursor-pointer'
        )}
        onClick={() => rightSidebarOpen && onRightSidebarClose?.()}
      >
        {children}
      </main>
    </div>
  );
}

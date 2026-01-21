import { Menu } from 'lucide-react';

interface HamburgerButtonProps {
  onClick: () => void;
}

export function HamburgerButton({ onClick }: HamburgerButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed top-4 left-4 z-30 p-2 rounded-md bg-background border border-border hover:bg-accent hover:text-accent-foreground transition-colors md:hidden"
      aria-label="Open sidebar"
    >
      <Menu className="w-6 h-6" />
    </button>
  );
}

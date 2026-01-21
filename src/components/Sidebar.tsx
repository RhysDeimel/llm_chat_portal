import { MessageSquarePlus, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  // Placeholder chat history items
  const chatHistory = [
    { id: 1, title: 'Chat about React hooks' },
    { id: 2, title: 'Discussion on TypeScript' },
    { id: 3, title: 'Building with Vite' },
    { id: 4, title: 'Tailwind CSS tips' },
    { id: 5, title: 'API integration patterns' },
    { id: 6, title: 'State management options' },
    { id: 7, title: 'Component architecture' },
  ];

  return (
    <>
      {/* Mobile backdrop overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 h-full w-64 bg-sidebar border-r border-sidebar-border z-50',
          'flex flex-col',
          'transition-transform duration-300 ease-in-out',
          // Mobile: slide in/out
          'transform md:transform-none',
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}
      >
        {/* Header with close button (mobile only) */}
        <div className="flex items-center justify-between p-4 border-b border-sidebar-border md:justify-start">
          <h2 className="text-lg font-semibold text-sidebar-foreground">
            LLM Chat Portal
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-sidebar-accent text-sidebar-foreground md:hidden"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* New Chat Button */}
        <div className="p-4">
          <button
            className={cn(
              'w-full flex items-center gap-3 px-4 py-3 rounded-lg',
              'bg-sidebar-primary text-sidebar-primary-foreground',
              'hover:bg-sidebar-primary/90',
              'transition-colors duration-200',
              'font-medium'
            )}
          >
            <MessageSquarePlus className="w-5 h-5" />
            <span>New Chat</span>
          </button>
        </div>

        {/* Chat History Section */}
        <div className="flex-1 flex flex-col min-h-0 px-4 pb-4">
          <h3 className="text-sm font-semibold text-sidebar-foreground/70 mb-2 px-2">
            Chat History
          </h3>

          {/* Scrollable chat list */}
          <div className="flex-1 overflow-y-auto space-y-1 scrollbar-thin">
            {chatHistory.map((chat) => (
              <button
                key={chat.id}
                className={cn(
                  'w-full text-left px-3 py-2 rounded-md',
                  'text-sm text-sidebar-foreground',
                  'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                  'transition-colors duration-150',
                  'truncate'
                )}
              >
                {chat.title}
              </button>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}

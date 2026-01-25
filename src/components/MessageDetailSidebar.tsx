import { useState } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Message } from './ChatMessage';

interface MessageDetailSidebarProps {
  message: Message | null;
  isOpen: boolean;
  onClose: () => void;
}

// Placeholder API call to send message to memory/system prompt
async function sendToMemory(
  messageId: string,
  content: string,
  notes: string
): Promise<void> {
  // Simulate API call
  console.log('Sending to memory:', { messageId, content, notes });
  await new Promise(resolve => setTimeout(resolve, 800));
  // In the future, this will dispatch to backend
}

export function MessageDetailSidebar({
  message,
  isOpen,
  onClose,
}: MessageDetailSidebarProps) {
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!message) return;

    setIsSubmitting(true);
    setShowSuccess(false);

    try {
      await sendToMemory(message.id, message.content, notes);
      setShowSuccess(true);
      setNotes('');
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    } catch (error) {
      console.error('Error sending to memory:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!message) return null;

  return (
    <>
      {/* Mobile backdrop overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Right Sidebar */}
      <aside
        className={cn(
          'fixed top-0 right-0 h-full w-80 bg-sidebar border-l border-sidebar-border z-50',
          'flex flex-col',
          'transition-transform duration-300 ease-in-out',
          // Mobile: slide in/out
          'transform md:transform-none',
          isOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'
        )}
      >
        {/* Header with close button */}
        <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
          <h2 className="text-lg font-semibold text-sidebar-foreground">
            Add to Memory
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-sidebar-accent text-sidebar-foreground"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col p-4 overflow-y-auto">
          {/* Selected Message Display */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-sidebar-foreground/70 mb-2">
              Selected Message
            </h3>
            <div className="bg-muted rounded-lg p-3 text-sm text-muted-foreground max-h-32 overflow-y-auto">
              <p className="whitespace-pre-wrap break-words">
                {message.content}
              </p>
            </div>
          </div>

          {/* Notes Textarea */}
          <div className="mb-4 flex-1 flex flex-col">
            <label
              htmlFor="memory-notes"
              className="text-sm font-semibold text-sidebar-foreground/70 mb-2"
            >
              Additional Context
            </label>
            <textarea
              id="memory-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add context or notes to save with this message..."
              className={cn(
                'flex-1 min-h-[120px] w-full rounded-lg px-3 py-2',
                'bg-background border border-input',
                'text-sm text-foreground',
                'placeholder:text-muted-foreground',
                'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                'resize-none'
              )}
              disabled={isSubmitting}
            />
          </div>

          {/* Success Message */}
          {showSuccess && (
            <div className="mb-4 p-3 rounded-lg bg-green-100 dark:bg-green-900/20 border border-green-300 dark:border-green-800">
              <p className="text-sm text-green-800 dark:text-green-200">
                Successfully added to memory!
              </p>
            </div>
          )}

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={cn(
              'w-full px-4 py-3 rounded-lg',
              'bg-sidebar-primary text-sidebar-primary-foreground',
              'hover:bg-sidebar-primary/90',
              'transition-colors duration-200',
              'font-medium',
              'disabled:opacity-50 disabled:cursor-not-allowed'
            )}
          >
            {isSubmitting ? 'Adding to Memory...' : 'Add to Memory'}
          </button>
        </div>
      </aside>
    </>
  );
}

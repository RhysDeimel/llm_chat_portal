import { useState, useRef, useEffect } from 'react';
import { Layout } from './components/Layout';
import { ChatMessage } from './components/ChatMessage';
import type { Message } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { MessageDetailSidebar } from './components/MessageDetailSidebar';

// Placeholder API call
async function sendMessageToAPI(message: string): Promise<string> {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  return `Echo: ${message}`;
}

export function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Call placeholder API
      const response = await sendMessageToAPI(content);

      // Add assistant response
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMessageClick = (message: Message) => {
    if (message.role === 'assistant') {
      setSelectedMessage(message);
    }
  };

  return (
    <Layout
      rightSidebarOpen={selectedMessage !== null}
      rightSidebarContent={
        <MessageDetailSidebar
          message={selectedMessage}
          isOpen={selectedMessage !== null}
          onClose={() => setSelectedMessage(null)}
        />
      }
      onRightSidebarClose={() => setSelectedMessage(null)}
    >
      <div className="flex flex-col h-screen">
        {/* Chat messages area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <h1 className="text-3xl font-bold mb-4">Welcome to LLM Chat Portal</h1>
                <p className="text-muted-foreground">
                  Start a conversation by typing a message below
                </p>
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  onMessageClick={handleMessageClick}
                />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Chat input at bottom */}
        <div className="border-t border-border bg-background p-4 md:p-6">
          <div className="max-w-4xl mx-auto">
            <ChatInput onSubmit={handleSendMessage} disabled={isLoading} />
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default App;
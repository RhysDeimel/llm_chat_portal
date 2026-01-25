import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ChatMessage, type Message } from '../src/components/ChatMessage';

describe('ChatMessage', () => {
  const createMessage = (role: 'user' | 'assistant', content: string): Message => ({
    id: '1',
    role,
    content,
    timestamp: new Date(),
  });

  it('renders user message with correct content', () => {
    const message = createMessage('user', 'Hello, world!');
    render(<ChatMessage message={message} />);
    
    expect(screen.getByText('Hello, world!')).toBeInTheDocument();
  });

  it('renders assistant message with correct content', () => {
    const message = createMessage('assistant', 'Hi there!');
    render(<ChatMessage message={message} />);
    
    expect(screen.getByText('Hi there!')).toBeInTheDocument();
  });

  it('applies correct alignment for user messages (right)', () => {
    const message = createMessage('user', 'Test');
    const { container } = render(<ChatMessage message={message} />);
    
    const wrapper = container.querySelector('.justify-end');
    expect(wrapper).toBeInTheDocument();
  });

  it('applies correct alignment for assistant messages (left)', () => {
    const message = createMessage('assistant', 'Test');
    const { container } = render(<ChatMessage message={message} />);
    
    const wrapper = container.querySelector('.justify-start');
    expect(wrapper).toBeInTheDocument();
  });

  it('applies primary background for user messages', () => {
    const message = createMessage('user', 'Test');
    const { container } = render(<ChatMessage message={message} />);
    
    const messageBox = container.querySelector('.bg-primary');
    expect(messageBox).toBeInTheDocument();
  });

  it('applies muted background for assistant messages', () => {
    const message = createMessage('assistant', 'Test');
    const { container } = render(<ChatMessage message={message} />);
    
    const messageBox = container.querySelector('.bg-muted');
    expect(messageBox).toBeInTheDocument();
  });

  it('handles multi-line content correctly', () => {
    const message = createMessage('user', 'Line 1\nLine 2\nLine 3');
    render(<ChatMessage message={message} />);
    
    expect(screen.getByText(/Line 1/)).toBeInTheDocument();
    expect(screen.getByText(/Line 2/)).toBeInTheDocument();
    expect(screen.getByText(/Line 3/)).toBeInTheDocument();
  });

  it('preserves whitespace in message content', () => {
    const message = createMessage('user', 'Text with    multiple   spaces');
    const { container } = render(<ChatMessage message={message} />);
    
    const paragraph = container.querySelector('p');
    expect(paragraph).toHaveClass('whitespace-pre-wrap');
  });

  it('allows word breaking for long words', () => {
    const message = createMessage('user', 'verylongwordwithoutspaces');
    const { container } = render(<ChatMessage message={message} />);
    
    const paragraph = container.querySelector('p');
    expect(paragraph).toHaveClass('break-words');
  });

  it('has rounded corners on message bubble', () => {
    const message = createMessage('user', 'Test');
    const { container } = render(<ChatMessage message={message} />);
    
    const messageBox = container.querySelector('.rounded-lg');
    expect(messageBox).toBeInTheDocument();
  });

  it('limits max width to 70% of container', () => {
    const message = createMessage('user', 'Test');
    const { container } = render(<ChatMessage message={message} />);
    
    const messageBox = container.querySelector('.max-w-\\[70\\%\\]');
    expect(messageBox).toBeInTheDocument();
  });

  it('renders paragraph with text-sm class', () => {
    const message = createMessage('user', 'Test');
    const { container } = render(<ChatMessage message={message} />);
    
    const paragraph = container.querySelector('p');
    expect(paragraph).toHaveClass('text-sm');
  });

  it('handles empty message content', () => {
    const message = createMessage('user', '');
    const { container } = render(<ChatMessage message={message} />);
    
    const messageBox = container.querySelector('.max-w-\\[70\\%\\]');
    expect(messageBox).toBeInTheDocument();
  });

  it('renders message with unique id', () => {
    const message1 = { ...createMessage('user', 'Test 1'), id: 'msg-1' };
    const message2 = { ...createMessage('user', 'Test 2'), id: 'msg-2' };
    
    const { rerender } = render(<ChatMessage message={message1} />);
    expect(screen.getByText('Test 1')).toBeInTheDocument();
    
    rerender(<ChatMessage message={message2} />);
    expect(screen.getByText('Test 2')).toBeInTheDocument();
  });
});

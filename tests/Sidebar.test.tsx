import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Sidebar } from '../src/components/Sidebar';

describe('Sidebar', () => {
  it('renders with title and chat history', () => {
    render(<Sidebar isOpen={true} onClose={() => {}} />);
    
    expect(screen.getByText('LLM Chat Portal')).toBeInTheDocument();
    expect(screen.getByText('New Chat')).toBeInTheDocument();
    expect(screen.getByText('Chat History')).toBeInTheDocument();
    expect(screen.getByText('Chat about React hooks')).toBeInTheDocument();
  });

  it('renders all 7 placeholder chat items', () => {
    render(<Sidebar isOpen={true} onClose={() => {}} />);
    
    expect(screen.getByText('Chat about React hooks')).toBeInTheDocument();
    expect(screen.getByText('Discussion on TypeScript')).toBeInTheDocument();
    expect(screen.getByText('Building with Vite')).toBeInTheDocument();
    expect(screen.getByText('Tailwind CSS tips')).toBeInTheDocument();
    expect(screen.getByText('API integration patterns')).toBeInTheDocument();
    expect(screen.getByText('State management options')).toBeInTheDocument();
    expect(screen.getByText('Component architecture')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Sidebar isOpen={true} onClose={onClose} />);
    
    const closeButton = screen.getByLabelText('Close sidebar');
    await user.click(closeButton);
    
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('calls onClose when backdrop is clicked', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const { container } = render(<Sidebar isOpen={true} onClose={onClose} />);
    
    // Find the backdrop div by class
    const backdrop = container.querySelector('.bg-black\\/50');
    expect(backdrop).toBeInTheDocument();
    
    await user.click(backdrop!);
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('applies translate-x-0 class when open', () => {
    const { container } = render(<Sidebar isOpen={true} onClose={() => {}} />);
    const sidebar = container.querySelector('aside');
    
    expect(sidebar).toHaveClass('translate-x-0');
  });

  it('applies -translate-x-full class when closed', () => {
    const { container } = render(<Sidebar isOpen={false} onClose={() => {}} />);
    const sidebar = container.querySelector('aside');
    
    expect(sidebar).toHaveClass('-translate-x-full');
  });

  it('does not render backdrop when closed', () => {
    const { container } = render(<Sidebar isOpen={false} onClose={() => {}} />);
    const backdrop = container.querySelector('.bg-black\\/50');
    
    expect(backdrop).not.toBeInTheDocument();
  });

  it('has fixed positioning and correct width classes', () => {
    const { container } = render(<Sidebar isOpen={true} onClose={() => {}} />);
    const sidebar = container.querySelector('aside');
    
    expect(sidebar).toHaveClass('fixed');
    expect(sidebar).toHaveClass('w-64');
  });

  it('New Chat button is rendered with icon', () => {
    render(<Sidebar isOpen={true} onClose={() => {}} />);
    
    const newChatButton = screen.getByRole('button', { name: /new chat/i });
    expect(newChatButton).toBeInTheDocument();
  });

  it('chat history items are interactive buttons', () => {
    render(<Sidebar isOpen={true} onClose={() => {}} />);
    
    const chatButton = screen.getByRole('button', { name: 'Chat about React hooks' });
    expect(chatButton).toBeInTheDocument();
    expect(chatButton.tagName).toBe('BUTTON');
  });
});

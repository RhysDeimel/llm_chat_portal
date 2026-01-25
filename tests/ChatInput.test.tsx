import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ChatInput } from '../src/components/ChatInput';

describe('ChatInput', () => {
  it('renders textarea with correct placeholder', () => {
    render(<ChatInput onSubmit={() => {}} />);
    
    expect(screen.getByPlaceholderText(/Type your message/)).toBeInTheDocument();
  });

  it('renders send button', () => {
    render(<ChatInput onSubmit={() => {}} />);
    
    expect(screen.getByLabelText('Send message')).toBeInTheDocument();
  });

  it('updates input value when typing', async () => {
    const user = userEvent.setup();
    render(<ChatInput onSubmit={() => {}} />);
    
    const textarea = screen.getByPlaceholderText(/Type your message/) as HTMLTextAreaElement;
    await user.type(textarea, 'Hello');
    
    expect(textarea.value).toBe('Hello');
  });

  it('calls onSubmit with trimmed message when form is submitted', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ChatInput onSubmit={onSubmit} />);
    
    const textarea = screen.getByPlaceholderText(/Type your message/);
    const button = screen.getByLabelText('Send message');
    
    await user.type(textarea, '  Hello World  ');
    await user.click(button);
    
    expect(onSubmit).toHaveBeenCalledWith('Hello World');
  });

  it('clears input after successful submission', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ChatInput onSubmit={onSubmit} />);
    
    const textarea = screen.getByPlaceholderText(/Type your message/) as HTMLTextAreaElement;
    const button = screen.getByLabelText('Send message');
    
    await user.type(textarea, 'Test message');
    await user.click(button);
    
    expect(textarea.value).toBe('');
  });

  it('does not submit empty or whitespace-only messages', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ChatInput onSubmit={onSubmit} />);
    
    const textarea = screen.getByPlaceholderText(/Type your message/);
    const button = screen.getByLabelText('Send message');
    
    await user.type(textarea, '   ');
    await user.click(button);
    
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits message when Enter key is pressed', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ChatInput onSubmit={onSubmit} />);
    
    const textarea = screen.getByPlaceholderText(/Type your message/);
    
    await user.type(textarea, 'Test message{Enter}');
    
    expect(onSubmit).toHaveBeenCalledWith('Test message');
  });

  it('does not submit when Shift+Enter is pressed (allows new line)', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ChatInput onSubmit={onSubmit} />);
    
    const textarea = screen.getByPlaceholderText(/Type your message/);
    
    await user.type(textarea, 'Line 1{Shift>}{Enter}{/Shift}Line 2');
    
    // Should not submit on Shift+Enter
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('disables textarea when disabled prop is true', () => {
    render(<ChatInput onSubmit={() => {}} disabled={true} />);
    
    const textarea = screen.getByPlaceholderText(/Type your message/);
    expect(textarea).toBeDisabled();
  });

  it('disables send button when disabled prop is true', () => {
    render(<ChatInput onSubmit={() => {}} disabled={true} />);
    
    const button = screen.getByLabelText('Send message');
    expect(button).toBeDisabled();
  });

  it('disables send button when input is empty', () => {
    render(<ChatInput onSubmit={() => {}} />);
    
    const button = screen.getByLabelText('Send message');
    expect(button).toBeDisabled();
  });

  it('enables send button when input has text', async () => {
    const user = userEvent.setup();
    render(<ChatInput onSubmit={() => {}} />);
    
    const textarea = screen.getByPlaceholderText(/Type your message/);
    const button = screen.getByLabelText('Send message');
    
    expect(button).toBeDisabled();
    
    await user.type(textarea, 'Test');
    
    expect(button).not.toBeDisabled();
  });

  it('does not submit when disabled even with Enter key', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ChatInput onSubmit={onSubmit} disabled={true} />);
    
    const textarea = screen.getByPlaceholderText(/Type your message/);
    
    await user.type(textarea, 'Test{Enter}');
    
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('renders as a form element', () => {
    const { container } = render(<ChatInput onSubmit={() => {}} />);
    
    const form = container.querySelector('form');
    expect(form).toBeInTheDocument();
  });

  it('send button is of type submit', () => {
    render(<ChatInput onSubmit={() => {}} />);
    
    const button = screen.getByLabelText('Send message');
    expect(button).toHaveAttribute('type', 'submit');
  });
});

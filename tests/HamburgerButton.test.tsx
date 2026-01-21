import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HamburgerButton } from '../src/components/HamburgerButton';

describe('HamburgerButton', () => {
  it('renders with correct label', () => {
    render(<HamburgerButton onClick={() => {}} />);
    
    expect(screen.getByLabelText('Open sidebar')).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<HamburgerButton onClick={onClick} />);
    
    const button = screen.getByLabelText('Open sidebar');
    await user.click(button);
    
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('has correct mobile-only classes', () => {
    render(<HamburgerButton onClick={() => {}} />);
    const button = screen.getByLabelText('Open sidebar');
    
    expect(button).toHaveClass('md:hidden');
  });

  it('has fixed positioning', () => {
    render(<HamburgerButton onClick={() => {}} />);
    const button = screen.getByLabelText('Open sidebar');
    
    expect(button).toHaveClass('fixed');
  });

  it('is rendered as a button element', () => {
    render(<HamburgerButton onClick={() => {}} />);
    const button = screen.getByLabelText('Open sidebar');
    
    expect(button.tagName).toBe('BUTTON');
  });
});

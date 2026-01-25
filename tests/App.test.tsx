import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from '../src/App';

describe('App', () => {
  it('renders welcome message', () => {
    render(<App />);
    
    expect(screen.getByText('Welcome to LLM Chat Portal')).toBeInTheDocument();
  });

  it('renders instructions text', () => {
    render(<App />);
    
    expect(screen.getByText(/Start a conversation by typing a message below/)).toBeInTheDocument();
  });

  it('renders layout with sidebar', () => {
    render(<App />);
    
    expect(screen.getByText('LLM Chat Portal')).toBeInTheDocument();
    expect(screen.getByText('New Chat')).toBeInTheDocument();
  });

  it('renders hamburger button for mobile', () => {
    render(<App />);
    
    expect(screen.getByLabelText('Open sidebar')).toBeInTheDocument();
  });

  it('welcome message is in heading element', () => {
    render(<App />);
    
    const heading = screen.getByRole('heading', { name: 'Welcome to LLM Chat Portal' });
    expect(heading).toBeInTheDocument();
    expect(heading.tagName).toBe('H1');
  });
});

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Layout } from '../src/components/Layout';

describe('Layout', () => {
  it('renders children correctly', () => {
    render(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );
    
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('renders sidebar and hamburger button', () => {
    render(<Layout><div>Content</div></Layout>);
    
    expect(screen.getByLabelText('Open sidebar')).toBeInTheDocument();
    expect(screen.getByText('LLM Chat Portal')).toBeInTheDocument();
  });

  it('sidebar is closed by default', () => {
    const { container } = render(<Layout><div>Content</div></Layout>);
    
    const sidebar = container.querySelector('aside');
    expect(sidebar).toHaveClass('-translate-x-full');
  });

  it('opens sidebar when hamburger button is clicked', async () => {
    const user = userEvent.setup();
    const { container } = render(<Layout><div>Content</div></Layout>);
    
    const hamburger = screen.getByLabelText('Open sidebar');
    await user.click(hamburger);
    
    // Sidebar should be visible (translate-x-0)
    const sidebar = container.querySelector('aside');
    expect(sidebar).toHaveClass('translate-x-0');
  });

  it('closes sidebar when close button is clicked', async () => {
    const user = userEvent.setup();
    const { container } = render(<Layout><div>Content</div></Layout>);
    
    // Open sidebar first
    const hamburger = screen.getByLabelText('Open sidebar');
    await user.click(hamburger);
    
    // Verify it's open
    let sidebar = container.querySelector('aside');
    expect(sidebar).toHaveClass('translate-x-0');
    
    // Then close it
    const closeButton = screen.getByLabelText('Close sidebar');
    await user.click(closeButton);
    
    sidebar = container.querySelector('aside');
    expect(sidebar).toHaveClass('-translate-x-full');
  });

  it('closes sidebar when backdrop is clicked', async () => {
    const user = userEvent.setup();
    const { container } = render(<Layout><div>Content</div></Layout>);
    
    // Open sidebar first
    const hamburger = screen.getByLabelText('Open sidebar');
    await user.click(hamburger);
    
    // Click backdrop
    const backdrop = container.querySelector('.bg-black\\/50');
    await user.click(backdrop!);
    
    // Sidebar should be closed
    const sidebar = container.querySelector('aside');
    expect(sidebar).toHaveClass('-translate-x-full');
  });

  it('main content has correct margin class for sidebar', () => {
    const { container } = render(<Layout><div>Content</div></Layout>);
    const main = container.querySelector('main');
    
    expect(main).toHaveClass('md:ml-64');
  });
});

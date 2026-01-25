import { describe, it, expect } from 'vitest';
import { cn } from '../src/lib/utils';

describe('cn utility', () => {
  it('merges class names correctly', () => {
    const result = cn('text-red-500', 'bg-blue-500');
    expect(result).toContain('text-red-500');
    expect(result).toContain('bg-blue-500');
  });

  it('handles conditional classes with clsx', () => {
    const result = cn('base', false && 'hidden', true && 'visible');
    expect(result).toContain('base');
    expect(result).toContain('visible');
    expect(result).not.toContain('hidden');
  });

  it('handles undefined and null values', () => {
    const result = cn('base', undefined, null, 'other');
    expect(result).toContain('base');
    expect(result).toContain('other');
  });

  it('merges conflicting Tailwind classes correctly', () => {
    // twMerge should keep the last class when there are conflicts
    const result = cn('p-4', 'p-8');
    expect(result).toBe('p-8');
  });

  it('handles arrays of classes', () => {
    const result = cn(['text-sm', 'font-bold']);
    expect(result).toContain('text-sm');
    expect(result).toContain('font-bold');
  });

  it('handles objects with conditional classes', () => {
    const result = cn({
      'text-red-500': true,
      'bg-blue-500': false,
      'p-4': true
    });
    expect(result).toContain('text-red-500');
    expect(result).not.toContain('bg-blue-500');
    expect(result).toContain('p-4');
  });

  it('handles empty input', () => {
    const result = cn();
    expect(result).toBe('');
  });

  it('handles mixed input types', () => {
    const result = cn(
      'base',
      ['array-class'],
      { 'object-class': true },
      null,
      undefined,
      false && 'conditional'
    );
    expect(result).toContain('base');
    expect(result).toContain('array-class');
    expect(result).toContain('object-class');
  });

  it('correctly merges responsive Tailwind classes', () => {
    const result = cn('md:p-4', 'md:p-8');
    expect(result).toBe('md:p-8');
  });

  it('preserves non-conflicting responsive classes', () => {
    const result = cn('p-4', 'md:p-8');
    expect(result).toContain('p-4');
    expect(result).toContain('md:p-8');
  });
});

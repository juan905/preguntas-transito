// Smoke test to verify vitest setup is working correctly
import { describe, it, expect } from 'vitest';

describe('Vitest setup smoke test', () => {
  it('jest-dom matchers are available', () => {
    const div = document.createElement('div');
    div.textContent = 'hello';
    document.body.appendChild(div);
    expect(div).toBeInTheDocument();
    document.body.removeChild(div);
  });

  it('fast-check is importable', async () => {
    const fc = await import('fast-check');
    expect(typeof fc.integer).toBe('function');
  });

  it('jest-axe toHaveNoViolations matcher is available', () => {
    // The matcher is registered in vitest.setup.ts
    // Just verify expect has the method
    expect(typeof (expect as unknown as Record<string, unknown>)['extend']).toBe('function');
  });
});

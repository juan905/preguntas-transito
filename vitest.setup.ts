import '@testing-library/jest-dom';
import { configureAxe, toHaveNoViolations } from 'jest-axe';
import { expect } from 'vitest';

// Configure jest-axe with toHaveNoViolations matcher
expect.extend(toHaveNoViolations);

// Configure axe with default options
configureAxe({
  rules: {},
});

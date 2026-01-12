import { tokenize } from './tokenize';
import { toRpn } from './toRpn';
import { evalRpn } from './evalRpn';
import type { AngleMode } from './types';
import { CalculatorError } from './types';

export * from './types';
export * from './functions';

/**
 * Evaluate a mathematical expression
 */
export function evaluate(expression: string, angleMode: AngleMode = 'DEG'): number {
  if (!expression || expression.trim() === '') {
    throw new CalculatorError('Empty expression');
  }

  const tokens = tokenize(expression);
  const rpn = toRpn(tokens);
  const result = evalRpn(rpn, angleMode);

  return result;
}

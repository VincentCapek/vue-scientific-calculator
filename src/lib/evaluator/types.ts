export type TokenType =
  | 'NUMBER'
  | 'OPERATOR'
  | 'FUNCTION'
  | 'LPAREN'
  | 'RPAREN'
  | 'CONSTANT';

export interface Token {
  type: TokenType;
  value: string;
  precedence?: number;
  rightAssociative?: boolean;
}

export type AngleMode = 'DEG' | 'RAD';

export class CalculatorError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CalculatorError';
  }
}

// Operator precedence levels
export const PRECEDENCE = {
  '+': 1,
  '-': 1,
  '*': 2,
  '/': 2,
  '%': 2,
  '^': 3,
  'unary-': 4,
} as const;

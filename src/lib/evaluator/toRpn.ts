import type { Token } from './types';
import { CalculatorError } from './types';

/**
 * Convert infix notation tokens to Reverse Polish Notation (RPN)
 * using the Shunting Yard algorithm
 */
export function toRpn(tokens: Token[]): Token[] {
  const output: Token[] = [];
  const operatorStack: Token[] = [];

  for (const token of tokens) {
    switch (token.type) {
      case 'NUMBER':
      case 'CONSTANT':
        output.push(token);
        break;

      case 'FUNCTION':
        operatorStack.push(token);
        break;

      case 'OPERATOR': {
        while (operatorStack.length > 0) {
          const top = operatorStack[operatorStack.length - 1]!;

          if (top.type !== 'OPERATOR') break;

          const o1Prec = token.precedence ?? 0;
          const o2Prec = top.precedence ?? 0;

          // Pop if top has higher precedence, or same precedence and left-associative
          const shouldPop = token.rightAssociative
            ? o2Prec > o1Prec
            : o2Prec >= o1Prec;

          if (!shouldPop) break;

          output.push(operatorStack.pop()!);
        }
        operatorStack.push(token);
        break;
      }

      case 'LPAREN':
        operatorStack.push(token);
        break;

      case 'RPAREN': {
        // Pop until we find the matching left paren
        let foundParen = false;
        while (operatorStack.length > 0) {
          const top = operatorStack[operatorStack.length - 1]!;
          if (top.type === 'LPAREN') {
            operatorStack.pop(); // Remove the left paren
            foundParen = true;
            break;
          }
          output.push(operatorStack.pop()!);
        }

        if (!foundParen) {
          throw new CalculatorError('Mismatched parentheses');
        }

        // If there's a function on top of the stack, pop it to output
        if (
          operatorStack.length > 0 &&
          operatorStack[operatorStack.length - 1]!.type === 'FUNCTION'
        ) {
          output.push(operatorStack.pop()!);
        }
        break;
      }
    }
  }

  // Pop remaining operators
  while (operatorStack.length > 0) {
    const top = operatorStack.pop()!;
    if (top.type === 'LPAREN' || top.type === 'RPAREN') {
      throw new CalculatorError('Mismatched parentheses');
    }
    output.push(top);
  }

  return output;
}

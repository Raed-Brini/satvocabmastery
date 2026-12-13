export type PasswordRuleId = 'length' | 'uppercase' | 'lowercase' | 'number' | 'symbol';

export interface PasswordRuleResult {
  id: PasswordRuleId;
  label: string;
  shortErrorLabel: string;
  met: boolean;
}

export interface PasswordValidationResult {
  valid: boolean;
  error: string | null;
  rules: PasswordRuleResult[];
}

export const MIN_PASSWORD_LENGTH = 8;

export function evaluatePasswordRules(password: string): PasswordRuleResult[] {
  return [
    {
      id: 'length',
      label: '8+ characters',
      shortErrorLabel: 'at least 8 characters',
      met: password.length >= MIN_PASSWORD_LENGTH,
    },
    {
      id: 'uppercase',
      label: '1 uppercase letter (A–Z)',
      shortErrorLabel: 'one uppercase letter',
      met: /\p{Lu}/u.test(password),
    },
    {
      id: 'lowercase',
      label: '1 lowercase letter (a–z)',
      shortErrorLabel: 'one lowercase letter',
      met: /\p{Ll}/u.test(password),
    },
    {
      id: 'number',
      label: '1 number (0–9)',
      shortErrorLabel: 'one number',
      met: /[0-9]/.test(password),
    },
    {
      id: 'symbol',
      label: '1 symbol (e.g. !@#$%)',
      shortErrorLabel: 'one symbol (non-letter character)',
      met: /[^\p{L}\p{N}\s]/u.test(password),
    },
  ];
}

export function validateSignUpPassword(password: string): PasswordValidationResult {
  const rules = evaluatePasswordRules(password);
  const missing = rules.filter((r) => !r.met);

  if (missing.length === 0) {
    return { valid: true, error: null, rules };
  }

  return {
    valid: false,
    error: `Password must include ${missing.map((r) => r.shortErrorLabel).join(', ')}.`,
    rules,
  };
}

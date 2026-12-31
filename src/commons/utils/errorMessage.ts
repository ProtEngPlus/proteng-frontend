import {
  ErrorExplanation,
  errorMessageRules,
} from "../configs/errorMessageConfig";

export function explainError(content: string): ErrorExplanation | null {
  const text = content.trim();
  if (!text) return null;

  const rule = errorMessageRules.find((item) => item.match.test(text));
  if (!rule) return null;

  return {
    cause: rule.cause,
    action: rule.action,
    isSystemFault: rule.isSystemFault,
  };
}

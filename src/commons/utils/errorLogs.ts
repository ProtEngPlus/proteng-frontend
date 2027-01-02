import { ErrorLog } from "../interfaces/Job.interface";

const WARNING_PREFIX = "warn:";
const EVALUATION_PREFIX = "evaluation could not start";

// conductor pushes {content, timestamp}
export function normalizeErrorLogs(raw: unknown): ErrorLog[] {
  if (!Array.isArray(raw)) return [];

  return raw.flatMap((entry) => {
    if (typeof entry === "string") {
      return entry.trim() ? [{ content: entry, timestamp: "" }] : [];
    }
    if (entry && typeof entry === "object") {
      const { content, timestamp } = entry as Partial<ErrorLog>;
      if (typeof content === "string" && content.trim()) {
        return [
          {
            content,
            timestamp: typeof timestamp === "string" ? timestamp : "",
          },
        ];
      }
    }
    return [];
  });
}

export function isWarningLog(log: ErrorLog): boolean {
  return log.content.trim().toLowerCase().startsWith(WARNING_PREFIX);
}

export function isEvaluationLog(log: ErrorLog): boolean {
  return log.content.trim().toLowerCase().startsWith(EVALUATION_PREFIX);
}

export function stripWarningPrefix(content: string): string {
  const trimmed = content.trim();
  return trimmed.toLowerCase().startsWith(WARNING_PREFIX)
    ? trimmed.slice(WARNING_PREFIX.length).trim()
    : trimmed;
}

export type SplitErrorLogs = {
  errors: ErrorLog[];
  warnings: ErrorLog[];
};

export function splitErrorLogs(raw: unknown): SplitErrorLogs {
  const logs = normalizeErrorLogs(raw).filter((log) => !isEvaluationLog(log));
  const ordered = [...logs].reverse();

  return {
    errors: ordered.filter((log) => !isWarningLog(log)),
    warnings: ordered.filter(isWarningLog),
  };
}

import { LabRow } from "../interfaces/AssayType.interface";

export const TOO_FEW_MESSAGE = `Total sequences should match minimum training batch size !\nMinimum training batch size can be modify in Step-4 “Top Model”`;

// the smallest selected batch size, not the first one the user picked
export const minimumBatchSize = (sizes: unknown): number => {
  if (!Array.isArray(sizes) || sizes.length === 0) return 0;
  const numbers = sizes.map(Number).filter((size) => !isNaN(size));
  return numbers.length > 0 ? Math.min(...numbers) : 0;
};

// the flat id exists once step 4 has been opened, before that only the nested default
export const minimumBatchSizeFrom = (values: unknown): number => {
  const form = (values ?? {}) as Record<string, unknown>;
  const topModel = form["Top Model"] as
    Record<string, Record<string, unknown>> | undefined;
  const options = form["options"] as
    Record<string, Record<string, unknown>> | undefined;
  return minimumBatchSize(
    form["train_batch_sizes"] ??
      topModel?.["RidgeCV"]?.["train_batch_sizes"] ??
      options?.["ridgecv"]?.["train_batch_sizes"],
  );
};

// rows whose sequence or score cannot be used at all, they never reach the form
export const invalidRowsMessage = (rows: LabRow[], message: string): string => {
  const validSequenceRegex = /^(?!.*[BJOUXZ])[A-Z]+$/i;

  for (const { sequence, score } of rows) {
    if (
      !sequence ||
      score == null ||
      isNaN(score) ||
      !validSequenceRegex.test(sequence) ||
      sequence.toUpperCase().includes("ATGC") ||
      (sequence !== sequence.toUpperCase() &&
        sequence !== sequence.toLowerCase())
    ) {
      return message;
    }
  }

  return "";
};

export const repeatedSequences = (rows: LabRow[]): string[] => {
  const seen = new Set<string>();
  const repeated = new Set<string>();
  rows.forEach(({ sequence }) => {
    const key = sequence.toUpperCase();
    if (seen.has(key)) repeated.add(key);
    seen.add(key);
  });
  return [...repeated];
};

// rows the form keeps but cannot run with yet
export const labInputError = (rows: LabRow[], minimumSize: number): string => {
  const repeated = repeatedSequences(rows);
  if (repeated.length > 0) {
    return `Duplicate sequences are not allowed: ${repeated.slice(0, 3).join(", ")}${repeated.length > 3 ? ` and ${repeated.length - 3} more` : ""}`;
  }
  if (rows.length < minimumSize) return TOO_FEW_MESSAGE;
  return "";
};

import { OptionValue } from "../interfaces/Job.interface";

export const MIN_FOLDS = 2;
export const TOOL_WITH_TRAIN_BATCH_SIZES = "ridgecv";

export type JobOptions = Record<string, Record<string, OptionValue>>;

const toBatchSizes = (value: unknown): number[] => {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => Number(item))
    .filter((item) => Number.isFinite(item));
};

export const trainBatchSizesOf = (options: JobOptions | undefined): number[] =>
  toBatchSizes(options?.[TOOL_WITH_TRAIN_BATCH_SIZES]?.train_batch_sizes);

export const foldCountError = (
  labSequences: number,
  trainBatchSizes: number[],
): string => {
  if (labSequences < MIN_FOLDS) {
    return `Top Model with RidgeCV cross-validates the lab results, so it needs at least ${MIN_FOLDS} lab sequences. This job has ${labSequences}. Add more lab results in the Lab Input tab before running.`;
  }
  if (trainBatchSizes.length === 0) return "";
  const smallest = Math.min(...trainBatchSizes);
  if (smallest < MIN_FOLDS) {
    return `Top Model with RidgeCV cross-validates every training batch, so each training batch size must be at least ${MIN_FOLDS}. The smallest in this job is ${smallest}. Raise the training batch sizes before running.`;
  }
  return "";
};

export const checkLabResultFolds = (
  options: JobOptions | undefined,
  labSequences: number,
): string => foldCountError(labSequences, trainBatchSizesOf(options));

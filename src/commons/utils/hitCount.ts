import { OptionValue } from "../interfaces/Job.interface";
import { QueryResult } from "../interfaces/QueryResult.interface";

export const VALIDATION_SET_HITS = 1;
export const TOOL_WITH_N_SPLITS = "unirep";

export type JobOptions = Record<string, Record<string, OptionValue>>;

const toNSplits = (value: unknown): number | null => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 2 ? parsed : null;
};

export const minSelectedHits = (nSplits: number): number =>
  nSplits + VALIDATION_SET_HITS;

export const nSplitsOf = (options: JobOptions | undefined): number | null =>
  toNSplits(options?.[TOOL_WITH_N_SPLITS]?.n_splits);

export const nSplitsFrom = (values: unknown): number | null => {
  const form = (values ?? {}) as Record<string, unknown>;
  const representation = form["Protein Representation"] as
    Record<string, Record<string, unknown>> | undefined;
  const options = form["options"] as
    Record<string, Record<string, unknown>> | undefined;
  return toNSplits(
    form["n_splits"] ??
      representation?.["Unirep"]?.["n_splits"] ??
      options?.[TOOL_WITH_N_SPLITS]?.["n_splits"],
  );
};

export const selectedHitCount = (
  queryResult: QueryResult | undefined,
): number =>
  queryResult?.result?.filter((item) => item.is_selected).length ?? 0;

export const hitCountError = (
  nSplits: number | null,
  selectedHits: number,
): string => {
  if (nSplits === null) return "";
  const required = minSelectedHits(nSplits);
  if (selectedHits >= required) return "";
  return `Protein Representation with UniRep splits the selected hits into ${nSplits} folds and keeps ${VALIDATION_SET_HITS} hit as the validation set, so it needs at least ${required} selected hits. This job has ${selectedHits}. Select more hits in Protein Query, widen the query filters, or lower N Splits before running.`;
};

export const checkSelectedHitCount = (
  options: JobOptions | undefined,
  selectedHits: number,
): string => hitCountError(nSplitsOf(options), selectedHits);

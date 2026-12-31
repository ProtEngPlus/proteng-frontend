export type ErrorExplanation = {
  cause: string;
  action: string;
  isSystemFault?: boolean;
};

export type ErrorMessageRule = ErrorExplanation & {
  match: RegExp;
};

const SYSTEM_FAULT_ACTION =
  "Report the job id to the team, then run the job again after they confirm the fix.";

export const errorMessageRules: ErrorMessageRule[] = [
  {
    match: /no sequence found/i,
    cause: "The query finished but found no sequence similar to the input.",
    action:
      "Pick another database, loosen the query filters, or check the input sequence.",
  },
  {
    match: /no result from mmseqs2/i,
    cause: "MMseqs2 searched the database and no hit passed the filters.",
    action:
      "Loosen the query filters, raise the number of sequences to keep, or pick another database.",
  },
  {
    match: /not ready after \d+ minutes/i,
    cause:
      "NCBI did not return the BLAST result before the query stopped waiting.",
    action:
      "Run the query again when NCBI is less busy, or use MMseqs2, which searches a local database.",
  },
  {
    match: /returned status=(failed|unknown)/i,
    cause: "NCBI dropped this BLAST search before it finished.",
    action: "Run the query again. If it keeps failing, use MMseqs2 instead.",
  },
  {
    match: /n_splits=\d+ greater than the number of samples/i,
    cause:
      "The protein representation stage has fewer training sequences than the number of folds, because one hit is kept as the validation set.",
    action: "Select more hits, widen the query filters, or lower N Splits.",
  },
  {
    match: /needs at least \d+ selected hits/i,
    cause:
      "The protein representation stage was stopped before it ran because the selected hits do not fill every fold.",
    action: "Select more hits, widen the query filters, or lower N Splits.",
  },
  {
    match: /lab result is missing/i,
    cause: "The top model stage needs lab results and this job has none.",
    action: "Upload the lab input for this job, then run the stage again.",
  },
  {
    match: /needs at least \d+ lab sequences/i,
    cause:
      "The top model stage was stopped before it ran because RidgeCV cannot cross-validate this few lab sequences.",
    action:
      "Add more lab results in the Lab Input tab, then run the stage again.",
  },
  {
    match: /training batch size to be at least \d+/i,
    cause:
      "The top model stage was stopped before it ran because a training batch holds too few samples to cross-validate.",
    action: "Raise the training batch sizes, then run the stage again.",
  },
  {
    match: /requires at least one train\/test split/i,
    cause:
      "The top model stage has fewer samples in a training batch than the folds it builds.",
    action: "Add more lab results or raise the training batch sizes.",
  },
  {
    match: /cannot mutate up to \d+ positions/i,
    cause:
      "The mutation stage was asked for more positions than the chosen regions cover.",
    action:
      "Widen the mutation regions or lower the number of positions to mutate.",
  },
  {
    match: /unsupported model type/i,
    cause:
      "The top model stage received a representation model it cannot read.",
    action: SYSTEM_FAULT_ACTION,
    isSystemFault: true,
  },
  {
    match: /no consumer on the evaluation plugin queue/i,
    cause: "The evaluation plugin is not running, so it never took the work.",
    action:
      "Start the plugin or ask the team to start it, then run the evaluation again.",
  },
  {
    match: /storage\.googleapis\.com|no such object|private_key is not set/i,
    cause: "The stage could not read or write its files in cloud storage.",
    action: SYSTEM_FAULT_ACTION,
    isSystemFault: true,
  },
  {
    match: /broker (returned the message|nacked)|wait for publish confirm/i,
    cause: "The stage could not be handed to the worker that runs it.",
    action: SYSTEM_FAULT_ACTION,
    isSystemFault: true,
  },
  {
    match: /message for stage \d+ but job is at stage \d+/i,
    cause: "A result arrived for a stage this job has not reached yet.",
    action: SYSTEM_FAULT_ACTION,
    isSystemFault: true,
  },
  {
    match: /ignored stale message for stage \d+/i,
    cause: "A duplicate result for a stage that already finished was ignored.",
    action: "Nothing to do. The job kept the result it already had.",
  },
  {
    match: /invalid stage/i,
    cause: "The job reached a stage the pipeline does not know.",
    action: SYSTEM_FAULT_ACTION,
    isSystemFault: true,
  },
];

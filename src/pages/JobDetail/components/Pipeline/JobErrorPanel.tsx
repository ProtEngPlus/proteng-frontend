import { Icon } from "@iconify/react/dist/iconify.js";
import { useMemo, useState } from "react";
import JobErrorMessage from "../../../../commons/components/Job/JobErrorMessage/JobErrorMessage";
import { ErrorLog, State } from "../../../../commons/interfaces/Job.interface";
import {
  splitErrorLogs,
  stripWarningPrefix,
} from "../../../../commons/utils/errorLogs";
import { formatDate } from "../../../../commons/utils/formatDate";

type JobErrorPanelProps = {
  state: State;
  errorLogs: unknown;
};

function LogLine({ log, isWarning }: { log: ErrorLog; isWarning: boolean }) {
  return (
    <li className="space-y-0.5">
      <JobErrorMessage
        content={isWarning ? stripWarningPrefix(log.content) : log.content}
      />
      {log.timestamp && (
        <p className="text-xs text-pep-gray">{formatDate(log.timestamp)}</p>
      )}
    </li>
  );
}

export default function JobErrorPanel({
  state,
  errorLogs,
}: JobErrorPanelProps) {
  const { errors, warnings } = useMemo(
    () => splitErrorLogs(errorLogs),
    [errorLogs],
  );
  const [isExpanded, setIsExpanded] = useState(false);

  if (errors.length === 0 && warnings.length === 0) return null;

  const isFailure = state === "FAILED" && errors.length > 0;
  const primaryIsWarning = errors.length === 0;
  const latest = primaryIsWarning ? warnings[0] : errors[0];
  const olderErrors = errors.slice(1);
  const olderWarnings = primaryIsWarning ? warnings.slice(1) : warnings;
  const hiddenCount = olderErrors.length + olderWarnings.length;

  const tone = isFailure
    ? "border-error bg-red-50 text-error"
    : "border-amber-300 bg-amber-50 text-amber-800";

  return (
    <div className={`rounded-lg border px-5 py-4 space-y-3 text-sm ${tone}`}>
      <div className="flex items-start gap-2">
        <Icon
          icon={isFailure ? "ic:round-error-outline" : "ic:round-info-outline"}
          width="20"
          height="20"
          className="shrink-0 mt-0.5"
        />
        <div className="space-y-1">
          <p className="font-medium">
            {isFailure
              ? "This job failed"
              : errors.length > 0
                ? "This job reported a problem earlier"
                : "Notes from this job"}
          </p>
          <JobErrorMessage
            content={
              primaryIsWarning
                ? stripWarningPrefix(latest.content)
                : latest.content
            }
          />
          {latest.timestamp && (
            <p className="text-xs opacity-80">{formatDate(latest.timestamp)}</p>
          )}
        </div>
      </div>

      {hiddenCount > 0 && (
        <div className="space-y-2">
          <button
            type="button"
            className="flex items-center gap-1 text-xs underline underline-offset-2"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Icon
              icon={
                isExpanded ? "ic:round-expand-less" : "ic:round-expand-more"
              }
              width="16"
              height="16"
            />
            {isExpanded
              ? "Hide earlier messages"
              : `Show ${hiddenCount} earlier message${hiddenCount > 1 ? "s" : ""}`}
          </button>
          {isExpanded && (
            <div className="space-y-3">
              {olderErrors.length > 0 && (
                <ul className="space-y-2 pl-7 list-disc marker:text-current">
                  {olderErrors.map((log, index) => (
                    <LogLine
                      key={`error-${index}`}
                      log={log}
                      isWarning={false}
                    />
                  ))}
                </ul>
              )}
              {olderWarnings.length > 0 && (
                <div className="space-y-1">
                  <p className="pl-7 text-xs font-medium text-pep-gray">
                    Warnings
                  </p>
                  <ul className="space-y-2 pl-7 list-disc text-pep-gray marker:text-current">
                    {olderWarnings.map((log, index) => (
                      <LogLine key={`warn-${index}`} log={log} isWarning />
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

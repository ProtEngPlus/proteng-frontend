import { Icon } from "@iconify/react/dist/iconify.js";
import { useState } from "react";
import { explainError } from "../../../utils/errorMessage";

type JobErrorMessageProps = {
  content: string;
};

export default function JobErrorMessage({ content }: JobErrorMessageProps) {
  const [isRawVisible, setIsRawVisible] = useState(false);
  const explanation = explainError(content);
  if (!explanation) {
    return <p className="break-words whitespace-pre-wrap">{content}</p>;
  }

  return (
    <div className="space-y-1">
      <p className="break-words whitespace-pre-wrap">{explanation.cause}</p>
      <p className="break-words whitespace-pre-wrap">
        <span className="font-medium">
          {explanation.isSystemFault
            ? "Nothing in this job to change: "
            : "What to do: "}
        </span>
        {explanation.action}
      </p>
      <button
        type="button"
        className="flex items-center gap-1 text-xs underline underline-offset-2"
        onClick={() => setIsRawVisible(!isRawVisible)}
      >
        <Icon
          icon={isRawVisible ? "ic:round-expand-less" : "ic:round-expand-more"}
          width="16"
          height="16"
        />
        {isRawVisible
          ? "Hide the original message"
          : "Show the original message"}
      </button>
      {isRawVisible && (
        <p className="rounded bg-white/70 px-2 py-1 font-mono text-xs break-words whitespace-pre-wrap">
          {content}
        </p>
      )}
    </div>
  );
}

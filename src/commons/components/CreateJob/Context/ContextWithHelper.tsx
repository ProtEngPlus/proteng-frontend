import { Icon } from "@iconify/react";
import { useState } from "react";
import editIcon from "../../../../assets/images/CreateJob/editIcon.svg";
import onEditIcon from "../../../../assets/images/CreateJob/onEditIcon.svg";

export default function ContextWithHelperText({
  title,
  children,
  helperText,
  isJobDetail = false,
  runTime,
  isConclusion = false,
  onEdit = true,
  onEditChange,
  onCancelEdit,
  disabled = false,
}: {
  title: string;
  children?: React.ReactNode;
  helperText: React.ReactNode;
  isJobDetail?: boolean;
  runTime?: string;
  isConclusion?: boolean; // for conclusion step
  onEdit?: boolean; // for conclusion step
  onEditChange?: () => void; // for conclusion step
  onCancelEdit?: () => void;
  disabled?: boolean;
}) {
  const [isRead, setRead] = useState(false);
  const lockedHint = `This step has already run. Use the Save Job's Configuration button to try other settings in a new job.`;

  return (
    <div className="space-y-6 font-light">
      <div className="min-w-fit flex border-l-4 border-pep-orange px-6 font-light text-xl gap-x-5">
        {title}
        <Icon
          icon="material-symbols:info-outline"
          className={`size-8 cursor-pointer ${
            isRead ? "text-pep-blue" : "text-pep-gray"
          } `}
          onClick={() => setRead(!isRead)}
        />
        {isConclusion &&
          (isJobDetail ? (
            <div className="flex items-center gap-x-3 text-base">
              {onEdit ? (
                <>
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      if (!disabled && onEditChange) onEditChange();
                    }}
                    className="rounded-md bg-pep-blue px-4 py-1.5 font-medium text-white hover:bg-pep-blue-hover disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (onCancelEdit) onCancelEdit();
                    }}
                    className="rounded-md border border-pep-gray-border px-4 py-1.5 hover:bg-blue-50 hover:text-pep-blue"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    disabled={disabled}
                    title={disabled ? lockedHint : undefined}
                    onClick={() => {
                      if (!disabled && onEditChange) onEditChange();
                    }}
                    className="flex items-center gap-x-2 rounded-md border border-pep-gray-border px-4 py-1.5 hover:bg-blue-50 hover:text-pep-blue disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <img src={editIcon} alt="" className="size-5" />
                    Edit
                  </button>
                  {disabled && (
                    <span className="text-sm text-pep-gray">{lockedHint}</span>
                  )}
                </>
              )}
            </div>
          ) : (
            <img
              src={disabled || !onEdit ? editIcon : onEditIcon}
              alt="edit"
              className={`size-8  ${
                disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer"
              }`}
              onClick={() => {
                if (!disabled && onEditChange) {
                  onEditChange();
                }
              }}
            />
          ))}
        {isJobDetail && runTime && (
          <div className="text-label font-light">
            Run Time: {runTime} Minutes
          </div>
        )}
      </div>
      <hr />
      <div className="relative">
        {/* children */}
        <div
          className={`rounded-lg  p-5 space-y-4 ${
            onEdit ? "bg-pep-blue-light" : "bg-white border border-pep-gray"
          }`}
        >
          <div className="flex space-x-3">
            <Icon icon="ep:setting" className="text-pep-gray size-6" />
            <label>Parameter Setup</label>
          </div>
          {children}
        </div>

        {/* Helper Text */}
        {isRead && (
          <div className="absolute inset-0 rounded-lg p-5 z-10 bg-pep-blue-light min-h-fit">
            <div className="flex space-x-3">
              <Icon icon="ep:setting" className="text-pep-gray size-6" />
              <label>Parameter Setup</label>
            </div>
            {helperText}
          </div>
        )}
      </div>
    </div>
  );
}

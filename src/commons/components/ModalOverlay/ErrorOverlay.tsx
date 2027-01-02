import { Icon } from "@iconify/react/dist/iconify.js";
import Button from "../Button/Button";

export type ErrorOverlayProps = {
  id: string;
  onClose: () => void;
  title: string;
  message: string;
};

export function ErrorOverlay({
  isVisible,
  errorProps,
}: {
  isVisible: boolean;
  errorProps: ErrorOverlayProps;
}) {
  const { id, onClose, title, message } = errorProps;

  if (!isVisible) return null;

  return (
    <div
      id={`error-modal-${id}`}
      tabIndex={-1}
      className="fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full h-full bg-gray-900/50"
    >
      <div className="modal-container max-w-[530px] w-fit bg-white opacity-100 border border-pep-gray-border rounded-lg px-8 py-5 space-y-11 m-auto shadow-dropShadow z-[100] text-center">
        <div className="modal-content">
          <Icon
            icon="ic:round-error-outline"
            width="40"
            height="40"
            className="mx-auto text-error"
          />
          <h1 className="leading-loose">{title}</h1>
          <div className="bg-error rounded-md w-[90px] h-[3px] mx-auto mb-6" />
          <label className="font-light text-sm leading-6">{message}</label>
        </div>
        <div className="flex flex-row place-content-center">
          <Button
            id="close"
            type="button"
            buttonType="cancel"
            text="Close"
            className="w-[190px] min-w-fit"
            onClick={onClose}
          />
        </div>
      </div>
    </div>
  );
}

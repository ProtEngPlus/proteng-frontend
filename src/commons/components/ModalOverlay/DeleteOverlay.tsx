import Button from "../Button/Button";
import { ReactNode, useEffect } from "react";
import deleteIcon from "../../../assets/images/ModalOverlay/deleteIcon.png";

export type DeleteOverlayProps = {
  id: string;
  onClose: () => void;
  onDelete: () => void;
  title: string;
  children?: ReactNode;
};

export function DeleteOverlay({
  isVisible,
  deleteProps,
}: {
  isVisible: boolean;
  deleteProps: DeleteOverlayProps;
}) {
  const { id, onClose, onDelete, title, children } = deleteProps;

  useEffect(() => {
    if (isVisible) {
      const handleWheel = (event: WheelEvent) => {
        event.preventDefault(); // Prevent scrolling
      };
      window.addEventListener("wheel", handleWheel, { passive: false });

      return () => {
        window.removeEventListener("wheel", handleWheel);
      };
    }
  }, [isVisible]);

  return (
    isVisible && (
      <div
        id={`delete-modal-${id}`}
        tabIndex={-1}
        className="fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full h-full bg-gray-900/50"
      >
        <div className="modal-container max-w-[530px] w-fit bg-white opacity-100 border border-pep-gray-border rounded-lg px-8 py-5 space-y-11 m-auto shadow-dropShadow z-[100] text-center">
          <div className="modal-content">
            <img src={deleteIcon} alt="Delete Icon" className="mx-auto" />
            <h1 className="leading-loose">{title}</h1>
            {children}
          </div>
          <div className="flex flex-row space-x-4 place-content-center">
            <Button
              id="cancel"
              buttonType="cancel"
              type="button"
              text="Cancel"
              className="w-[190px] min-w-fit"
              onClick={onClose}
            />
            <Button
              id="delete"
              buttonType="delete"
              type="button"
              text="Delete"
              className="w-[190px] min-w-fit"
              onClick={onDelete}
            />
          </div>
        </div>
      </div>
    )
  );
}

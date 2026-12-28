import { Icon } from "@iconify/react/dist/iconify.js";
import Button from "../../Button/Button";
import { Modal } from "flowbite";
import type { ModalOptions, ModalInterface } from "flowbite";
import { useEffect, useState } from "react";
import Textarea from "../InputField/InputField/Textarea";
import { useFormContext } from "react-hook-form";
import { LabManualInputTable } from "./LabInputTable";
import {
  invalidRowsMessage,
  minimumBatchSize,
  TOO_FEW_MESSAGE,
} from "../../../utils/labInput";

export type ManualInputOverlayProps = {
  onClose: () => void;
  onConfirm: (data: { sequence: string; score: number }[]) => void;
};

export function ManualInput({
  setProteinVisible,
  isVisible,
  manualInputProps,
}: {
  setProteinVisible: React.Dispatch<React.SetStateAction<boolean>>;
  isVisible: boolean;
  manualInputProps: ManualInputOverlayProps;
}) {
  const { onClose, onConfirm } = manualInputProps;
  const { watch, getValues } = useFormContext();
  const inputManual = watch("lab-result-manual");
  const inputProtein = watch("input_protein");
  const minimumSize = minimumBatchSize(
    getValues("train_batch_sizes") ??
      getValues("Top Model.RidgeCV.train_batch_sizes") ??
      getValues("options.ridgecv.train_batch_sizes"),
  );
  const [data, setData] = useState<{ sequence: string; score: number }[]>([]);
  const [isError, setIsError] = useState({
    isValidate: true,
    errorMessage: "",
  });

  useEffect(() => {
    const $modalElement = document.querySelector(`#manual-input`);
    let modal: ModalInterface | null = null;

    if ($modalElement instanceof HTMLElement && isVisible) {
      const modalOptions: ModalOptions = {
        placement: "bottom-right",
        backdrop: "dynamic",
        backdropClasses: "bg-gray-900/50 fixed inset-0 z-10",
        closable: true,
      };

      modal = new Modal($modalElement, modalOptions);
      modal.show();
      document.body.style.overflow = "hidden";
      document.body.style.height = "100vh";
    } else {
      document.body.style.overflow = "auto";
      document.body.style.height = "auto";
    }

    return () => {
      if (modal) {
        modal.hide();
      }
      document.body.style.overflow = "auto";
      document.body.style.height = "auto";
    };
  }, [isVisible]);

  const checkValidate = (data: { sequence: string; score: number }[]) => {
    if (data.length < minimumSize) {
      return {
        isValidate: false,
        errorMessage: TOO_FEW_MESSAGE.replace(/\n/g, " "),
      };
    }

    const message = invalidRowsMessage(data, "Input format mismatch !");
    return { isValidate: message === "", errorMessage: message };
  };

  const handleAdd = () => {
    // Split the string into lines
    const lines = inputManual.trim().split("\n");

    // Map each line into an object with sequence and score
    const newData = lines.map((line: string) => {
      const [sequence, score] = line
        .split(",")
        .map((item: string) => item.trim());
      return { sequence, score: parseFloat(score) };
    });

    const validation = checkValidate(newData);
    setIsError(validation);

    if (validation.isValidate) {
      setData(newData);
    }
  };

  return (
    isVisible && (
      <div
        id="manual-input"
        tabIndex={-1}
        className="fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full h-full bg-gray-900/50 mt-0"
      >
        <div
          data-testid="manual-input-overlay"
          className="space-y-5 w-fit h-fit"
        >
          <div className="w-full h-full flex bg-pep-blue-light opacity-100 px-8 py-5 gap-x-8 m-auto z-[70] text-center">
            <div className="flex-grow place-items-start space-y-5 mt-14 bg-white p-3 rounded-xl h-fit">
              <div className="flex space-x-3">
                <Icon
                  icon="hugeicons:dna"
                  className="size-6 min-w-6 min-h-6 text-pep-gray"
                />
                <label className="font-light">Input:</label>
              </div>
              <div className="grow w-[500px]">
                <Textarea
                  id="lab-result-manual"
                  className={`${!isError.isValidate ? "!border-error" : ""}`}
                  placeholder={`Protein Sequence, Score\nProtein Sequence, Score\nProtein Sequence, Score`}
                />
                {!isError.isValidate && (
                  <span className="w-full flex text-left ml-auto text-sm font-light text-error break-all">
                    {isError.errorMessage}
                  </span>
                )}
              </div>
              <Button
                id="add-input"
                buttonType="submit"
                type="button"
                text="Add"
                className="w-fit px-3 py-2 font-normal inline-flex whitespace-nowrap text-center gap-3 text-pep-dark-gray"
                onClick={handleAdd}
              >
                <Icon icon="basil:add-outline" className="size-6" />
              </Button>
            </div>
            <div className="flex flex-col space-y-8">
              <div className="flex space-x-2">
                <span className="text-pep-dark-gray font-normal">Total:</span>
                <span className="font-light text-pep-blue">
                  {data.length} sequences
                </span>
              </div>
              <div className="flex-grow">
                <LabManualInputTable
                  setProteinVisible={setProteinVisible}
                  inputProtein={inputProtein}
                  data={data}
                  setData={setData}
                />
              </div>
            </div>
          </div>
          <div className="flex py-5 space-x-16 place-self-center">
            <Button
              id="cancel"
              buttonType="cancel"
              text="Cancel"
              className="w-[190px] min-w-fit"
              onClick={onClose}
            />
            <Button
              id="confirm"
              buttonType="next"
              text="Upload"
              className="w-[190px] min-w-fit font-light"
              onClick={() => onConfirm(data)}
            />
          </div>
        </div>
      </div>
    )
  );
}

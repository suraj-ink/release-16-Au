import React, { createContext, useState, useContext, ReactNode } from "react";
import ConfirmationDialog from "../components/dialogs/ConfirmationDialog";

export type ConfirmMessageType = "confirm" | "info" | "warning" | "error";

interface DialogContextProps {
  showConfirmDialog: (
    type: ConfirmMessageType,
    message: string,
    onConfirm: () => void
  ) => void;
}

const ConfirmationDialogContext = createContext<DialogContextProps>({
  showConfirmDialog: () => { },
});

export const useConfirmationDialog = () =>
  useContext(ConfirmationDialogContext);

const ConfirmationDialogProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [open, setOpen] = useState(false);
  const [dialogType, setDialogType] = useState<
    "confirm" | "info" | "warning" | "error"
  >("confirm");
  const [dialogMessage, setDialogMessage] = useState("");
  const [dialogOnConfirm, setDialogOnConfirm] = useState<() => void>(() => { });

  const showConfirmDialog = (
    type: "confirm" | "info" | "warning" | "error",
    message: string,
    onConfirm: () => void
  ) => {
    setDialogType(type);
    setDialogMessage(message);
    setDialogOnConfirm(() => onConfirm);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleConfirm = () => {
    dialogOnConfirm();
    setOpen(false);
  };

  return (
    <ConfirmationDialogContext.Provider value={{ showConfirmDialog }}>
      {children}
      <ConfirmationDialog
        open={open}
        onClose={handleClose}
        onConfirm={handleConfirm}
        type={dialogType}
        message={dialogMessage}
      />
    </ConfirmationDialogContext.Provider>
  );
};

export default ConfirmationDialogProvider;

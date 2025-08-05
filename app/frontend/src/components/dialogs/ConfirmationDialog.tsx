import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import WarningIcon from "@mui/icons-material/Warning";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";

interface ConfirmationDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  type: "confirm" | "info" | "warning" | "error";
  message: string;
}

const icons = {
  confirm: <CheckCircleIcon style={{ color: "#1976d2", fontSize: 30 }} />,
  info: <InfoIcon style={{ color: "#1976d2", fontSize: 30 }} />,
  warning: <WarningIcon style={{ color: "#ffa000", fontSize: 30 }} />,
  error: <ErrorIcon style={{ color: "#d32f2f", fontSize: 30 }} />,
};

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  open,
  onClose,
  onConfirm,
  type,
  message,
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      maxWidth="xs"
    >
      <DialogTitle id="alert-dialog-title" style={{ textAlign: "center" }}>
        {icons[type]}
      </DialogTitle>
      <DialogContent dividers>
        <DialogContentText
          id="alert-dialog-description"
          style={{ textAlign: "center" }}
        >
          {message}
        </DialogContentText>
      </DialogContent>
      <DialogActions style={{ justifyContent: "center" }}>
        <Button onClick={onClose} color="error">
          Reject
        </Button>
        <Button onClick={onConfirm} color="primary" autoFocus>
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmationDialog;

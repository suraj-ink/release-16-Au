import React, { useState, useRef } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  Typography,
} from "@mui/material";

interface OtpDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (otp: string) => void;
  errorMessage?: string;
}

const OtpDialog: React.FC<OtpDialogProps> = ({
  open,
  onClose,
  onSubmit,
  errorMessage,
}) => {
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleChange = (index: number, value: string) => {
    if (/^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value !== "" && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleSubmit = () => {
    onSubmit(otp.join(""));
    setOtp(["", "", "", "", "", ""]); // Clear all input boxes after submission
    inputRefs.current[0]?.focus(); // Optionally focus the first input after clearing
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle fontWeight={"500"}>Enter OTP</DialogTitle>
      <DialogContent>
        <Grid container spacing={1} justifyContent="center">
          {otp.map((digit, index) => (
            <Grid key={index}>
              <TextField
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                inputProps={{
                  maxLength: 1,
                  ref: (el: HTMLInputElement) =>
                    (inputRefs.current[index] = el),
                }}
                style={{ width: "3rem", textAlign: "center" }}
              />
            </Grid>
          ))}
        </Grid>
        {errorMessage && (
          <Typography
            color="error"
            style={{ marginTop: "1rem", textAlign: "center" }}
          >
            {errorMessage}
          </Typography>
        )}
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => {
            setOtp(["", "", "", "", "", ""]);
            onClose();
          }}
          color="error"
          variant="outlined"
          size="small"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          color="primary"
          variant="outlined"
          size="small"
        >
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default OtpDialog;

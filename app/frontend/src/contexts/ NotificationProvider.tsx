import React, { useState, useContext, createContext } from "react";
import { Alert, Snackbar, SnackbarOrigin, SnackbarCloseReason } from "@mui/material";

interface Notification {
  message: string;
  severity: "success" | "info" | "warning" | "error";
  key: number; // Unique key for each notification
}

const NotificationContext = createContext<
  (message: string, severity: "success" | "info" | "warning" | "error") => void
>(() => {});

export const useNotification = () => useContext(NotificationContext);

interface NotificationProviderProps {
  children: React.ReactNode;
}

const NotificationProvider: React.FC<NotificationProviderProps> = ({
  children,
}) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const notify = (
    message: string,
    severity: "success" | "info" | "warning" | "error"
  ) => {
    const newNotification = { message, severity, key: new Date().getTime() };
    setNotifications((prev) => [newNotification, ...prev]);
  };

  const handleClose =
    (key: number) => (event?: React.SyntheticEvent | Event, reason?: SnackbarCloseReason) => {
      if (reason === "clickaway") {
        return;
      }
      setNotifications((prev) =>
        prev.filter((notification) => notification.key !== key)
      );
    };

  const snackbarOrigin: SnackbarOrigin = {
    vertical: "top",
    horizontal: "right",
  };

  return (
    <NotificationContext.Provider value={notify}>
      {children}
      {notifications.map((notification) => (
        <Snackbar
          key={notification.key}
          open={true}
          autoHideDuration={3000}
          onClose={handleClose(notification.key)}
          anchorOrigin={snackbarOrigin}
          style={{ marginTop: notifications.indexOf(notification) * 55 }} // Adjust margin to stack notifications
        >
          <Alert
            onClose={handleClose(notification.key)}
            severity={notification.severity}
            variant="filled"
          >
            {notification.message}
          </Alert>
        </Snackbar>
      ))}
    </NotificationContext.Provider>
  );
};

export default NotificationProvider;

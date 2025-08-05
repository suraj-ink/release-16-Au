import "./style.css";
import * as React from "react";
import { ReactRouterAppProvider } from "@toolpad/core/react-router";
import { Outlet, useNavigate } from "react-router-dom";
import type { Session } from "@toolpad/core";
import { SessionContext } from "./contexts/SessionContext";
import { MENULIST } from "./components/navigation/Menu";
import NotificationProvider from "./contexts/ NotificationProvider";
import ConfirmationDialogProvider from "./contexts/ConfirmationDialogProvider";
import logo from "./assets/react.svg";
// import { useTheme } from "@mui/material/styles";

const BRANDING = {
  logo: (
    <img
      src={logo}
      alt="Viral Thread"
      style={{ maxHeight: 36, marginTop: ".20rem" }}
    />
  ),
  title: "Viral Thread",
};

export default function App() {
  const navigate = useNavigate();

  const [session, setSession] = React.useState<Session | null>(() => {
    const storedSession = localStorage.getItem("session");
    return storedSession ? JSON.parse(storedSession) : null;
  });

  const signIn = React.useCallback(() => {
    navigate("/sign-in");
  }, [navigate]);

  const signOut = React.useCallback(() => {
    setSession(null);
    localStorage.removeItem("session");
    localStorage.removeItem("token");
    navigate("/sign-in");
  }, [navigate]);

  const sessionContextValue = React.useMemo(
    () => ({ session, setSession }),
    [session, setSession]
  );

  return (
    <SessionContext.Provider value={sessionContextValue}>
      <NotificationProvider>
        <ConfirmationDialogProvider>
          <ReactRouterAppProvider
            navigation={MENULIST}
            branding={BRANDING}
            session={session}
            authentication={{ signIn, signOut }}
          >
            <Outlet />
          </ReactRouterAppProvider>
        </ConfirmationDialogProvider>
      </NotificationProvider>
    </SessionContext.Provider>
  );
}

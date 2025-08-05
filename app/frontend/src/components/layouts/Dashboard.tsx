import "../../style.css";
import { Outlet, Navigate, useLocation } from "react-router-dom";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";
import { PageContainer } from "@toolpad/core/PageContainer";
import { useSession } from "../../contexts/SessionContext";
// import Footer from "./Footer";

export default function Layout() {
  const { session } = useSession();
  const location = useLocation();

  if (!session) {
    // Add the `callbackUrl` search parameter
    const redirectTo = `/sign-in?callbackUrl=${encodeURIComponent(location.pathname)}`;

    return <Navigate to={redirectTo} replace />;
  }

  return (
    <DashboardLayout
      sx={{
        "& .MuiDrawer-root .MuiListItem-root": { height: "2.5rem" },
        "& .MuiDrawer-root .MuiListItem-root .MuiListItemButton-root": {
          padding: "2px 11px",
          height: "2rem",
        },
        "& .MuiDrawer-root .MuiListItemText-root .MuiTypography-root": {
          fontSize: "1rem",
           fontWeight: 500,
        },
        "& .MuiBox-root .MuiContainer-root": { padding: 1 },
        "& .MuiBox-root .MuiContainer-root .MuiContainer-root": { padding: 1 },
        ".menu-item-icon": { fontSize: "1.1rem" },


      }}
      sidebarExpandedWidth={270}
    >
      <PageContainer title="">
        <Outlet />
      </PageContainer>
      {/* <Footer /> */}
    </DashboardLayout>
  );
}

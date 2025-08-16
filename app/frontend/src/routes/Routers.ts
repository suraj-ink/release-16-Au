import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Layout from "../components/layouts/Dashboard";

// import OrdersPage from "../pages/purchase/orders";
import { SignUpPage } from "../pages/auth/SignUp";
import SignIn from "../pages/auth/SignIn";
import PageNotFound from "../pages/PageNotFound";
// import PricesPage from "../pages/prices/Prices";
// import DashboardPage from "../pages/dashboard/Dashboard";
// import AdminUsersPage from "../pages/admin/users/AdminUsersPage";
// import AdminRedirect from "../pages/admin/AdminRedirect";
// import RoleManagementPage from "../pages/admin/roles/RolesManagement";
// import SettingPage from "../pages/admin/settings/Settings";
// import UserProfile from "../pages/users/UserProfile";
// import NotFoundPage from "../pages/NotFound";
// import SenderIdsPage from "../pages/senderid/SenderIdsPage";
// import ApiIntegrationPage from "../pages/integration/ApiIntegrationPage";

 import Filter from "../pages/Filter/Filter";
 import InfluencerMapping  from "../pages/InfluencerMapping/InfluencerMapping"
 import ShowingPlatform from "../pages/ShowingPlatform/ShowingPlatform" 

export const Router = createBrowserRouter([
  {
    Component: App,
    children: [
      {
        path: "/",
        Component: Layout,
        children: [
        //   {
        //     path: "/dashboard",
        //     Component: DashboardPage,
        //   },
        //   {
        //     path: "/profile",
        //     Component: UserProfile,
        //   },
        //   {
        //     path: "/integration",
        //     Component: ApiIntegrationPage,
        //   },
        //   {
        //     path: "/orders",
        //     Component: OrdersPage,
        //   },
        //   {
        //     path: "/pricing",
        //     Component: PricesPage,
        //   },
        //   {
        //     path: "admin",
        //     Component: AdminRedirect,
        //     children: [
        //       { path: "manage-users", Component: AdminUsersPage },
        //       { path: "manage-roles", Component: RoleManagementPage },
        //       { path: "settings", Component: SettingPage },
        //     ],
        //   },      
        ],
      },
      {
        path: "/sign-in",
        Component: SignIn,
      },
             {
        path: "/Filter",
        Component: Filter,
      },
       {
        path: "/InfluencerMapping",
        Component: InfluencerMapping ,
      },
      {
        path: "/ShowingPlatform",
        Component: ShowingPlatform ,
      },
      {
        path: "/sign-up",
        Component: SignUpPage,
      },
      { path: "*", Component: PageNotFound },
    ],
  },
]);

import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import BarChartIcon from "@mui/icons-material/BarChart";
import DescriptionIcon from "@mui/icons-material/Description";
import LayersIcon from "@mui/icons-material/Layers";
import CurrencyRupeeTwoToneIcon from "@mui/icons-material/CurrencyRupeeTwoTone";
import type { Navigation } from "@toolpad/core";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import LockIcon from "@mui/icons-material/Lock";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import { ApiRounded } from "@mui/icons-material";
export const MENULIST: Navigation = [
  {
    kind: "header",
    title: "Main items",
  },
  {
    segment: "dashboard",
    title: "Dashboard",
    icon: <DashboardIcon className="menu-item-icon" />,
  },
  {
    segment: "profile",
    title: "Profile",
    icon: <BadgeOutlinedIcon className="menu-item-icon" />,
  },
  {
    segment: "integration",
    title: "Api Integration",
    icon: <ApiRounded className="menu-item-icon" />,
  },
  {
    segment: "pricing",
    title: "Pricing",
    icon: <CurrencyRupeeTwoToneIcon className="menu-item-icon" />,
  },
  {
    segment: "orders",
    title: "Orders",
    icon: <ShoppingCartIcon className="menu-item-icon" />,
  },
  {
    kind: "divider",
  },
  { kind: "header", title: "Admin" },
  {
    segment: "admin",
    title: "Preferences",
    children: [
      {
        segment: "manage-users",
        title: "Manage Users",
        icon: <PeopleOutlinedIcon className="menu-item-icon" />,
      },
      {
        segment: "manage-roles",
        title: "Manage Roles",
        icon: <LockIcon className="menu-item-icon" />,
      },
      {
        segment: "settings",
        title: "Settings",
        icon: <SettingsOutlinedIcon className="menu-item-icon" />,
      },
    ],
  },
  {
    kind: "divider",
  },
  {
    kind: "header",
    title: "Analytics",
  },
  {
    segment: "reports",
    title: "Reports",
    icon: <BarChartIcon className="menu-item-icon" />,
    children: [
      {
        segment: "sales",
        title: "Sales",
        icon: <DescriptionIcon className="menu-item-icon" />,
      },
      {
        segment: "traffic",
        title: "Traffic",
        icon: <DescriptionIcon className="menu-item-icon" />,
      },
    ],
  },
  {
    segment: "integrations",
    title: "Integrations",
    icon: <LayersIcon className="menu-item-icon" />,
  },
];

import { paths } from "../../constants/paths";

export interface MenuItem {
  key: string;
  label: string;
  icon: string;
  url?: string;
  children?: MenuItem[];
}

export const items: MenuItem[] = [
  {
    key: "0",
    label: "Dashboard",
    icon: "pi pi-fw pi-desktop",
    url: paths.dashboard,
  },
  //   {
  //     key: "1",
  //     label: "menu_estate",
  //     icon: "pi pi-fw pi-building",
  //     children: [
  //       {
  //         key: "1-1",
  //         label: "menu_project",
  //         icon: "pi pi-fw pi-list",
  //         url: paths.project,
  //       },
  //       {
  //         key: "1-2",
  //         label: "menu_zone",
  //         icon: "pi pi-fw pi-map",
  //         url: paths.zone,
  //       },
  //       {
  //         key: "1-3",
  //         label: "menu_building",
  //         icon: "pi pi-fw pi-building",
  //         url: paths.building,
  //       },
  //       {
  //         key: "1-4",
  //         label: "menu_floor",
  //         icon: "pi pi-fw pi-bars",
  //         url: paths.floor,
  //       },
  //       {
  //         key: "1-5",
  //         label: "menu_property",
  //         icon: "pi pi-fw pi-home",
  //         url: paths.property,
  //       },
  //       {
  //         key: "1-6",
  //         label: "menu_catalog",
  //         icon: "pi pi-fw pi-th-large",
  //         url: paths.catalog,
  //       },
  //     ],
  //   },
  {
    key: "6",
    label: "Profile",
    icon: "pi pi-fw pi-user-edit",
    url: paths.profile,
  },
];

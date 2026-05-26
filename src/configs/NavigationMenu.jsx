import {
  HomeOutlined,
  NotificationOutlined,
  BulbOutlined,
  RocketOutlined,
  CloudOutlined,
  ExperimentOutlined,
} from "@ant-design/icons";

const NavigationMenu = [
  {
    key: "/",
    label: "Trang chủ",
    icon: <HomeOutlined />,
  },
  {
    key: "/noti",
    label: "Tin tức",
    icon: <NotificationOutlined />,
  },
  {
    key: "/tips",
    label: "Newbie Tips",
    icon: <BulbOutlined />,
  },
  {
    key: "/gears",
    label: "Equipments",
    icon: <RocketOutlined />,
  },
  {
    key: "/ships",
    label: "Ships",
    icon: <CloudOutlined />,
  },
  {
    key: "/items",
    label: "Items",
    icon: <ExperimentOutlined />,
  },
  {
    key: "/augments",
    label: "Augments",
    icon: <ExperimentOutlined />,
  },
];

export default NavigationMenu;

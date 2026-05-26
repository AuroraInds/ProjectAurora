import { Menu } from "antd";
import NavigationMenu from "../../configs/NavigationMenu";

const NavMenu = ({ onclick, selectedkeys }) => {
  return (
    <Menu
      theme="dark"
      mode="inline"
      selectedKeys={selectedkeys}
      className="menu-bar"
      items={NavigationMenu}
      onClick={onclick}
    />
  );
};

export default NavMenu;

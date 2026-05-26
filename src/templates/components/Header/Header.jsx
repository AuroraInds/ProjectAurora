import { useLocation, useNavigate } from "react-router-dom";
import { Divider, Menu, Space } from "antd";
import { HeaderMenu } from "../../../configs/HeaderMenu";
import ThemeButton from "../../../components/ui/ThemeButton/ThemeButton";

//to add more menu item, edit HeaderMenu in configs folder

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <>
      <Space wrap size={6}>
        <ThemeButton />
        <Divider vertical />
        <Menu
          className="header-menu"
          theme="dark"
          mode="horizontal"
          items={HeaderMenu}
          selectedKeys={[location.pathname]}
          onClick={({ key }) => {
            navigate(key);
          }}
        />
      </Space>
    </>
  );
};

export default Header;

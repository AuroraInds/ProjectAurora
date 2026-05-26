import { Drawer, Flex } from "antd";
import Logo from "../../../components/ui/Logo/Logo";
import NavMenu from "../../../components/menu/NavMenu";
import { useLocation, useNavigate } from "react-router-dom";

const NavDrawer = ({ open, close, setDrawerVisible }) => {
  const location = useLocation();
  const navigate = useNavigate();
  return (
    <Drawer
      className="drawer"
      placement="right"
      mask={{ blur: false }}
      closable={true}
      open={open}
      onClose={close}
      //   size={200}
      title={
        <>
          <Flex justify="center" align="center">
            <Logo />
          </Flex>
        </>
      }
    >
      <NavMenu
        selectedkeys={[location.pathname]}
        onclick={({ key }) => {
          navigate(key);
          // setDrawerVisible(false);
        }}
      />
    </Drawer>
  );
};

export default NavDrawer;

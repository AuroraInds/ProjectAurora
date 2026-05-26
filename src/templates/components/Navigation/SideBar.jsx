import React from "react";
import { Flex } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import Logo from "../../../components/ui/Logo/Logo";
import NavMenu from "../../../components/menu/NavMenu";

const SideBar = ({ setDrawerVisible }) => {
  const location = useLocation();
  const navigate = useNavigate();
  return (
    <>
      <Flex
        className="logo cursor"
        justify="center"
        align="center"
        onClick={() => {
          navigate("/");
          // setDrawerVisible(false);
        }}
      >
        <Logo />
      </Flex>

      <NavMenu
        selectedkeys={[location.pathname]}
        onclick={({ key }) => {
          navigate(key);
          // setDrawerVisible(false);
        }}
      />
    </>
  );
};

export default SideBar;

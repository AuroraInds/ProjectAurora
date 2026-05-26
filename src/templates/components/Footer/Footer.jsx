import { Divider, Flex, Space, Typography } from "antd";
import {
  CopyrightOutlined,
  LockOutlined,
  BugOutlined,
  FormOutlined,
} from "@ant-design/icons";
import packageJson from "../../../../package.json";
import { Link } from "react-router-dom";

const version = packageJson.version;
const env = import.meta.env.MODE;

const Footer = () => {
  return (
    <>
      <Flex justify="space-between" wrap>
        <p className="white bold">
          Version:{" "}
          <span className="a">
            {version} {env}
          </span>
        </p>

        <p className="white bold">
          ©2024-{new Date().getFullYear()}{" "}
          <span className="rainbow-text">PROJECT AURORA</span>. CODED BY{" "}
          <span className="a">TEKA</span>
        </p>
      </Flex>
    </>
  );
};

export default Footer;

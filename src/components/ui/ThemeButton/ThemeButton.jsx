import { Button } from "antd";
import { useTheme } from "../../../context/ThemeContext";
import { SunOutlined, MoonOutlined } from "@ant-design/icons";

const ThemeButton = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  return (
    <Button
      icon={isDarkMode ? <SunOutlined /> : <MoonOutlined />}
      onClick={toggleTheme}
      variant="link"
      color="default"
      className="theme-btn"
    />
  );
};

export default ThemeButton;

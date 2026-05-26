import { useEffect } from "react";
import { Spin } from "antd";
import { useNavigate } from "react-router-dom";
import { LoadingOutlined } from "@ant-design/icons";

const PageSpinner = ({
  redirectPath = "/",
  timeout = 1000,
  tip = "Đang tải...",
}) => {
  const navigate = useNavigate();
  useEffect(() => {
    if (redirectPath) {
      const timer = setTimeout(() => navigate(redirectPath), timeout);
      return () => clearTimeout(timer);
    }
  }, [redirectPath, timeout, navigate]);
  return (
    <Spin
      size="large"
      indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />}
      fullscreen
      tip={tip}
    />
  );
};

export default PageSpinner;

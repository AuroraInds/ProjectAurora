import logoimg from "../../../assets/logo/essegs.webp";
import { Avatar } from "antd";

const Logo = ({ size = 50, src = logoimg, bg = "" }) => {
  return <Avatar size={size} src={src} className={bg} />;
};

export default Logo;

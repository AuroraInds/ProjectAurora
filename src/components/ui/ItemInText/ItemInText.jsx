import { Avatar } from "antd";

const ItemInText = ({
  img = "https://via.placeholder.com/64",
  size = 30,
  shape = "square",
  bg = "",
}) => {
  return <Avatar shape={shape} size={size} src={img} className={bg} />;
};

export default ItemInText;

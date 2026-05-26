// import { useState, useEffect } from "react";
// import { useLocation } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext";
import "./bg.css";

import bgLight from "../../../assets/bg/star_level_bg_531.webp";
import bgDark from "../../../assets/bg/star_level_bg_598.webp";
// import depotBg from '../../../assets/bg/technology_bg.webp'

const lightOpacity = 0.9;
const darkOpacity = 0.4;

const DynamicBG = () => {
  const { isDarkMode } = useTheme();
  // const [visible, setVisible] = useState(false);
  // const [bg, setBg] = useState(null);

  const bg = isDarkMode ? bgDark : bgLight;

  const opacity = isDarkMode ? darkOpacity : lightOpacity;
  return (
    <div
      className="bg"
      style={{
        backgroundImage: bg ? `url(${bg})` : "none",
        opacity,
      }}
    />
  );
};

export default DynamicBG;

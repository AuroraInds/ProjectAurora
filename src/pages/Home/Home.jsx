import React from "react";
import "./Home.css";
import {
  Typography,
  Space,
  Card,
  Badge,
  Avatar,
  Tag,
  Progress,
  Steps,
  Divider,
  Row,
  Col,
  Alert,
} from "antd";
import { useNavigate } from "react-router-dom";
import { useBreakpoint } from "../../hooks/useBreakpoint";
import placeholder from "../../assets/logo/essegs.webp";
import ItemInText from "../../components/ui/ItemInText/ItemInText";

const { Title, Link } = Typography;

const Home = () => {
  const navigate = useNavigate();
  const { isMobile } = useBreakpoint();
  return (
    <div>
      <div className="home-container">
        <div className="home-hero">
          <div className="hero-wrap">
            <Title className="home-title">
              AZUR LANE <Avatar size={isMobile ? 40 : 84} src={placeholder} />{" "}
              GUIDE
            </Title>
            <Title level={4} className="home-subtitle text-outline" italic>
              Cooked medium rare for East Laos Gooner
            </Title>
          </div>
          {/* <MaintCountdown maintTime={maintTime} /> */}
        </div>

        {/* <CountDownContainer /> */}

        <div className="container-2">
          <Card
            title={
              <>
                <ItemInText img={placeholder} size={60} /> Wiki{" "}
              </>
            }
            className="card-head-bgimg vertical-mg-30"
            variant="borderless"
          ></Card>
        </div>
      </div>
    </div>
  );
};

export default Home;

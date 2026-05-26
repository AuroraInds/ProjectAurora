import { useState } from "react";
import { Layout, ConfigProvider, FloatButton, Alert, Modal } from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  CaretLeftOutlined,
  CaretRightOutlined,
} from "@ant-design/icons";
import { useLocation, Router, Routes, Route } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
// import { checkDesktop, checkMobile } from "../components/utils/Responsive";
import { useBreakpoint } from "../hooks/useBreakpoint";
import dayjs from "dayjs";
import "dayjs/locale/vi";
dayjs.locale("vi");
import viVN from "antd/locale/vi_VN";
import DynamicBG from "./components/DynamicBG/DynamicBG";
import PublicRoutes from "../routes/PublicRoutes";
import "./template.css";
import HeaderSection from "./components/Header/Header";
import FooterSection from "./components/Footer/Footer";
import ScrollToTop from "../components/utils/ScrollToTop";
import NavDrawer from "./components/Navigation/NavDrawer";
import SideBar from "./components/Navigation/SideBar";

const { ErrorBoundary } = Alert;
const { Sider, Header, Content, Footer } = Layout;
const siderStyle = {
  overflow: "auto",
  height: "100vh",
  position: "sticky",
  insetInlineStart: 0,
  top: 0,
  scrollbarWidth: "thin",
  scrollbarGutter: "stable",
  zIndex: 100,
};

export const MainLayout = () => {
  const { algorithm, isDarkMode } = useTheme();
  const [collapsed, setCollapsed] = useState(true);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const { isMobile, isDesktop } = useBreakpoint();
  const showSider = isDesktop;

  const toggleDrawer = () => {
    setDrawerVisible(!drawerVisible);
  };

  return (
    <ConfigProvider
      theme={{
        algorithm,
        token: {
          colorPrimary: "#20a0ba",
          // colorBgBase: isDarkMode ? "#212529" : "#C8DEF4",
          colorBgBase: isDarkMode ? "#212529" : undefined,
          fontFamily:
            "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          fontSize: 16,
          lineHeight: 1.5,
        },
        components: {
          Card: {
            headerBg: "#20a0ba",
            algorithm: false,
            paddingLG: isMobile ? 6 : 20,
          },
          Typography: {
            // Text colors
            colorText: isDarkMode ? "#e0e0e0" : "#1a1a1a",
            colorTextHeading: isDarkMode ? "#ffffff" : "#000000",
            colorTextDescription: isDarkMode ? "#a0a0a0" : "#595959",
            colorTextDisabled: isDarkMode ? "#666666" : "#bfbfbf",
            // Link colors
            colorLink: isDarkMode ? "#ffa500" : "#1677ff",
            colorLinkHover: isDarkMode ? "#ff4400" : "#69b1ff",
            colorLinkActive: isDarkMode ? "#ad7207" : "#0958d9",
            // Font sizes
            fontSize: isMobile ? 14 : 16,
            fontSizeHeading1: isMobile ? 28 : 34,
            fontSizeHeading2: isMobile ? 24 : 28,
            fontSizeHeading3: isMobile ? 20 : 24,
            fontSizeHeading4: isMobile ? 18 : 20,
            fontSizeHeading5: isMobile ? 16 : 18,
            fontSizeHeading6: isMobile ? 14 : 16,
            // Line heights
            lineHeight: 1.5,
            lineHeightHeading1: 1.3,
            lineHeightHeading2: 1.35,
            lineHeightHeading3: 1.4,
            // Font weight
            fontWeightStrong: 600,
            // Link decoration
            linkDecoration: "none",
            linkHoverDecoration: "underline",
            // Margins
            marginMD: isMobile ? 8 : 16,
            marginLG: isMobile ? 12 : 24,
          },
        },
      }}
      locale={viVN}
    >
      <ErrorBoundary>
        <Layout hasSider>
          {showSider ? (
            <Sider
              style={siderStyle}
              theme="dark"
              collapsible
              collapsed={collapsed}
              // className="sider"
              onCollapse={(value) => setCollapsed(value)}
            >
              <SideBar />
            </Sider>
          ) : (
            <NavDrawer
              open={drawerVisible}
              close={() => setDrawerVisible(false)}
              // setDrawerVisible={setDrawerVisible}
            />
          )}

          <Layout>
            <DynamicBG />
            <Header className="header">
              <HeaderSection />
            </Header>
            <Content className="content">
              <ScrollToTop />
              <Routes>
                <Route path="*" element={<PublicRoutes />} />
                {/* <Route path="system/*" element={<PrivateRoutes />} /> */}
              </Routes>

              {!showSider ? (
                <FloatButton.Group shape="square" style={{ bottom: "13%" }}>
                  <FloatButton.BackTop />
                  <FloatButton
                    type="primary"
                    onClick={toggleDrawer}
                    icon={
                      collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />
                    }
                  />
                </FloatButton.Group>
              ) : (
                <FloatButton.BackTop />
              )}
            </Content>
            <Footer className="footer">
              <FooterSection />
            </Footer>
          </Layout>
        </Layout>
      </ErrorBoundary>
    </ConfigProvider>
  );
};

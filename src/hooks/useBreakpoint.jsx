import { useMediaQuery } from "react-responsive";

export const useBreakpoint = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 991 });
  const isDesktop = useMediaQuery({ minWidth: 992 });
  const isTabletPortrait = useMediaQuery({
    minWidth: 768,
    maxWidth: 991,
    orientation: "portrait",
  });
  const isNotMobile = useMediaQuery({ minWidth: 768 });
  return { isMobile, isTablet, isDesktop, isTabletPortrait, isNotMobile };
};

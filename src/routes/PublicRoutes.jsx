import React, { useState, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import PageSpinner from "./PageSpinner";

import HomePage from "../pages/Home/Home";

const PublicRoutes = () => {
  //   const env = import.meta.env.MODE;
  const location = useLocation();
  // const [isLoading, setIsLoading] = useState(true);
  // useEffect(() => {
  //   const timer = setTimeout(() => setIsLoading(false), 500);
  //   return () => clearTimeout(timer);
  // }, [location.key]);
  return (
    <Routes location={location} key={location.pathname}>
      {/* {isLoading && <PageSpinner tip="Đang tải..." />} */}
      <Route index path="/" element={<HomePage />} />
    </Routes>
  );
};

export default PublicRoutes;



import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import TopHeader from "./Topheader";
import HomePage from "../SlideSection/HomePage";

const Layout = () => {
  const location = useLocation();

  const hideSliderRoutes = [
   
    "/expertise",
    "/medical",
    "/services",
    "/package",
    "/attestation",
    "/recruitment",
    "/ticket",
     "/about",
    "/contact",
    "/privacy",
  ];
  const shouldShowSlider = !hideSliderRoutes.includes(location.pathname);

  return (
<div className="flex flex-col min-h-screen w-full overflow-x-hidden">
  <TopHeader />
  <Header />

  <main className="flex-1 w-full pt-24 sm:pt-24 md:pt-28 lg:pt-28 xl:pt-28">
    {shouldShowSlider && <HomePage />}
    <Outlet />
  </main>

  <Footer />
</div>

  );
};

export default Layout;

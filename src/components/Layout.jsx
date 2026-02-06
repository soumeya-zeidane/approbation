import { useLocation } from "react-router-dom";
import Navbar from "./navbar";

const Layout = ({ children }) => {
  const location = useLocation();

  const showNavbar = location.pathname !== "/" ;

  return (
    <>
      {showNavbar && <Navbar />}
      {children}
    </>
  );
};

export default Layout;

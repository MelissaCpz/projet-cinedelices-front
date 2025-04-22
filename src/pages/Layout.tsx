import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ContextWrappers from "../components/ContextWrappers";
import { ToastContainer } from "react-toastify";

export default function Layout() {
  return (
    <ContextWrappers>
      <Header />
      <main>
        <ToastContainer />
        <Outlet />
      </main>
      <Footer />
    </ContextWrappers>
  );
}

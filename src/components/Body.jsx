import NavBar from "./NavBar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

const Body = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />

      <main className="flex-1 p-6">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Body;

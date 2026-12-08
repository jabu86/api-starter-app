import { Outlet } from "react-router-dom";

import Header from "../componentes/admin/Header.jsx";
import SideBar from "../componentes/admin/SideBar.jsx";
import Footer from "../componentes/admin/Footer.jsx";

function AdminLayout({ handleSideBarClick, closeSideBarOnMobile, sideBarOpen }) {
  return (
    <div className="container-fluid">
      <div className="row g-0 admin-layout-row">
        {sideBarOpen && (
          <button
            type="button"
            className="sidebar-backdrop"
            aria-label="Close admin navigation"
            onClick={handleSideBarClick}
          />
        )}
        <SideBar sideBarOpen={sideBarOpen} closeSideBarOnMobile={closeSideBarOnMobile} />
        <main className="content col-md-10 m-0">
          <Header handleSideBarClick={handleSideBarClick} sideBarOpen={sideBarOpen} />
          <Outlet />
          <Footer />
        </main>
      </div>
    </div>
  );
}
export default AdminLayout;

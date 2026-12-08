import { useEffect, useState } from "react";
import OrderList from "../../componentes/admin/OrderList.jsx";
import SearchBar from "../../componentes/admin/SearchBar.jsx";
import { useNavigate } from "react-router-dom";
import {
  faDashboard, faWarehouse,
} from "@fortawesome/free-solid-svg-icons";
import Breadcrumb from "../../componentes/admin/Breadcrumb.jsx";

import {API_URL} from "../../services/api";
function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    perPage: 10,
    totalItems: 0,
    totalPages: 0,
  });

  const getOrders = async (page = 1, searchTerm = "") => {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "5",
        search: searchTerm || "",
      });

      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }
      const res = await fetch(`${API_URL}/api/admin/orders`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();

      if (data.success) {
        setOrders(data.orders);
      }
    } catch (error) {
      if (error.response) {
        console.log(error.response);
      }
    }
  };

  useEffect(() => {
    document.title = `Admin > Orders`;  
  }, []);
  useState(() => {
    getOrders(1, "");
  });

  const handlePageChange = (page) => {
    // setCurrentPage(currentPage);
    getOrders(page, search);
  };

  return (
      <>
        <Breadcrumb route1={'/admin'} route2={'/admin/orders'} parentPage={'Dashboard'} page={`Orders`}  icon1={faDashboard} icon2={faWarehouse} />
    <div className="row p-2">
      <div className="col-12 mb-1">
        <SearchBar search={search} setSearch={setSearch} getData={getOrders} />
        <div className="table-responsive admin-table-scroll" tabIndex={0} role="region" aria-label="Scrollable admin table">
        <table className="table">
          <caption>List of brands</caption>
          <thead>
            <tr>
              <th>ID</th>
              <th>USER</th>
              <th>DATE</th>
              <th>TOTAL</th>
              <th>PAID</th>
              <th>DELIVERED</th>
              <th>ACTION</th>

            </tr>
          </thead>
          <tbody className="table-group-divider">
            <OrderList
              orders={orders}
              pagination={pagination}
               handlePageChange={handlePageChange}
            />
          </tbody>
        </table>
        </div>
      </div>
    </div>
        </>
  );
}

export default Orders;

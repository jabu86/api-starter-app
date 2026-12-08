import { useEffect, useState } from "react";
import BrandList from "../../componentes/admin/BrandList.jsx";
import Modal from "../../componentes/admin/Modal.jsx";
import BrandForm from "../../componentes/admin/BrandForm.jsx";
import SearchBar from "../../componentes/admin/SearchBar.jsx";
import Swal from "sweetalert2";
import Breadcrumb from '../../componentes/admin/Breadcrumb.jsx'
import {
  faDashboard, faTrademark,
} from "@fortawesome/free-solid-svg-icons";
import {toast} from "react-toastify";
import {useNavigate} from "react-router-dom";
import {API_URL} from "../../services/api";
function Brands({ openModal, show }) {
  const navigate = useNavigate();
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [errors, setErrors] = useState({});
  const [search, setSearch] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    perPage: 10,
    totalItems: 0,
    totalPages: 0,
  });
  const getBrands = async (page = 1, searchTerm = "") => {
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
      const res = await fetch(`${API_URL}/api/admin/brands?${params.toString()}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();

      if(res.status === 401){
        toast.error(data.message);
      }

      setBrands(data.brands || []);
      setPagination(data.pagination);
    } catch (error) {
      console.log(error.response);
    }
  };

  useEffect(() => {
    document.title = `Admin > Brands`;
  }, []);

  useState(() => {
    getBrands(1, "");
  })

   const handlePageChange = (page) => {
    // setCurrentPage(currentPage);
    getBrands(page, search);
  };

  const handleAddBrand = () => {
    setSelectedBrand(null);
    setIsEditing(false);
    setErrors({});
    openModal(show);
  };

  const handleEditBrand = (brand) => {
    setSelectedBrand(brand);
    setIsEditing(true);
    setErrors({});
    openModal(show);
  };

  const handleSaveBrand = async (form) => {
    setErrors({});
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("image", form.image);

    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const res = await fetch(`${API_URL}/api/admin/brands`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
    const data = await res.json();
    if(res.status === 401){
      toast.error(data.message);
    }
    if (res.status === 400 && data.errors) {
      const groupedErrors = data.errors.reduce((acc, err) => {
        if (!acc[err.path]) {
          acc[err.path] = [];
        }
        acc[err.path].push(err.msg);
        return acc;
      }, {});
      setErrors(groupedErrors || {});
      return;
    }

    if (data.success) {
      setErrors({});
      openModal(show);
      getBrands();
      await Swal.mixin({
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        didOpen: (toast) => {
          toast.onmouseenter = Swal.stopTimer;
          toast.onmouseleave = Swal.resumeTimer;
        },
      }).fire({
        icon: "success",
        title: data.message,
      });
    }
  };

  const handleUpdateBrand = async (form) => {
    setErrors({});
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("image", form.image);
    formData.append("id", selectedBrand.id);
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const res = await fetch(`${API_URL}/api/admin/brands`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const data = await res.json();

    if(res.status === 401){
      toast.error(data.message);
    }

    if (res.status === 400 && data.errors) {
      const groupedErrors = data.errors.reduce((acc, err) => {
        if (!acc[err.path]) {
          acc[err.path] = [];
        }
        acc[err.path].push(err.msg);
        return acc;
      }, {});
      setErrors(groupedErrors || {});
      return;
    }
    if (data.success) {
      setErrors({});
      openModal(show);
      getBrands();
      await Swal.mixin({
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        didOpen: (toast) => {
          toast.onmouseenter = Swal.stopTimer;
          toast.onmouseleave = Swal.resumeTimer;
        },
      }).fire({
        icon: "success",
        title: data.message,
      });
    }
  };

  const handleDeleteBrand = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {

      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }
      if (!result.isConfirmed) return;

      const res = await fetch(`${API_URL}/api/admin/brands/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();

      if(res.status === 401){
        toast.error(data.message);
      }

      if (data.success) {
        getBrands();
      }
      if (data.success)
        Swal.fire({
          title: "Deleted!",
          text: data.message,
          icon: "success",
        });
    });
  };

  return (
    <>
      <Breadcrumb route1={'/admin'} route2={'/admin/brands'} parentPage={'Dashboard'} page={'Brands'} icon1={faDashboard} icon2={faTrademark} />
      <div className="row p-3">
        <div className="col-md-8">
            <SearchBar search={search} setSearch={setSearch} getData={getBrands} />
        </div>
        <div className="col-md-4">
          <button
              className="btn btn-primary float-end"
              type="button"
              onClick={() => handleAddBrand(show)}
          >
            Add Brand
          </button>
        </div>
      </div>
    <div className="row p-3">
      <div className="col-12 mb-1">
        <div className="table-responsive admin-table-scroll" tabIndex={0} role="region" aria-label="Scrollable admin table">
        <table className="table">
          <caption>List of brands</caption>
          <thead>
            <tr>
              <th>BRAND</th>
              <th>IMAGE</th>
              <th className="text-center">ACTION</th>
            </tr>
          </thead>
          <tbody className="table-group-divider">
            <BrandList
              brands={brands}
              handleEditBrand={handleEditBrand}
              show={show}
              handleDeleteBrand={handleDeleteBrand}
              pagination={pagination}
              handlePageChange={handlePageChange}
            />
          </tbody>
        </table>
        </div>
      </div>
      {show && (
        <Modal
          openModal={openModal}
          show={show}
          title={isEditing ? "Edit Brand" : "Add Brand"}
          closeModal={() => openModal(false)}
        >
          <BrandForm
            initialData={selectedBrand}
            onSubmit={isEditing ? handleUpdateBrand : handleSaveBrand}
            show={show}
            closeModal={() => openModal(false)}
            errors={errors}
          />
        </Modal>
      )}
    </div>
    </>
  );
}

export default Brands;

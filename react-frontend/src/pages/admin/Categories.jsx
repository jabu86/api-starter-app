import { useEffect, useState } from "react";
import Modal from "../../componentes/admin/Modal.jsx";
import CategoryList from "../../componentes/admin/CategoryList.jsx";
import CategoryForm from "../../componentes/admin/CategoryForm.jsx";
import SearchBar from "../../componentes/admin/SearchBar.jsx";
import Swal from "sweetalert2";
import Breadcrumb from "../../componentes/admin/Breadcrumb.jsx";
import { faDashboard, faLayerGroup } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { API_URL } from "../../services/api";
function Categories({ openModal, show }) {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [errors, setErrors] = useState({});

  const [search, setSearch] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    perPage: 10,
    totalItems: 0,
    totalPages: 0,
  });
  const [initialData, setInitialData] = useState({});
  const getCategories = async (page = 1, searchTerm = "") => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "10",
        search: searchTerm || "",
      });

      const res = await fetch(
        `${API_URL}/api/admin/categories?${params.toString()}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const data = await res.json();
      if (res.status === 401) {
        toast.error(data.message);
      }
      setPagination(data.pagination);
      setCategories(data.categories || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    document.title = `Admin > Categories`;
  }, []);
  useState(() => {
    getCategories(1, "");
  });
  const handlePageChange = (page) => {
    // setCurrentPage(currentPage);
    getCategories(page, search);
  };
  const handleAddCategory = () => {
    openModal(show);
    setIsEditing(false);
    setErrors({});
    setInitialData({});
  };
  const handleEditCategory = (categoy) => {
    openModal(show);
    setIsEditing(true);
    setErrors({});
    setInitialData(categoy);
  };

  const handleSaveCategory = async (form) => {
    setErrors({});
    let url = isEditing
      ? `/api/admin/categories/${form.id}`
      : `/api/admin/categories`;
    const payload = {
      name: form.name,
      description: form.description,
    };
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }
      const res = await fetch(`${API_URL}${url}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.status === 401) {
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
        getCategories();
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
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteCategory = async (id) => {
    try {
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      }).then(async (result) => {
        if (!result.isConfirmed) return;
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }
        const res = await fetch(`${API_URL}/api/admin/categories/${id}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (res.status === 401) {
          toast.error(data.message);
        }
        if (data.success) {
          getCategories();
        }
        if (data.success) {
          Swal.fire({
            title: "Deleted!",
            text: data.message,
            icon: "success",
          });
        }
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Breadcrumb
        route1={"/admin"}
        route2={"/admin/categories"}
        parentPage={"Dashboard"}
        page={"Categories"}
        icon1={faDashboard}
        icon2={faLayerGroup}
      />
      <div className="row p-2">
        <div className="col-md-8">
          <SearchBar
            search={search}
            setSearch={setSearch}
            getData={getCategories}
          />
        </div>
        <div className="col-md-4">
          <button
            className="btn btn-primary float-end"
            type="button"
            onClick={() => handleAddCategory(show)}
          >
            Add Category
          </button>
        </div>
      </div>
      <div className="row p-2">
        <div className="col-12 mb-1">
          <div className="table-responsive admin-table-scroll" tabIndex={0} role="region" aria-label="Scrollable admin table">
          <table className="table">
            <caption>List of categories</caption>
            <thead>
              <tr>
                <th>NAME</th>
                <th className="text-center">ACTION</th>
              </tr>
            </thead>
            <tbody className="table-group-divider">
              <CategoryList
                categories={categories}
                handleEditCategory={handleEditCategory}
                show={show}
                handleDeleteCategory={handleDeleteCategory}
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
            title={isEditing ? "Edit Category" : "Add Category"}
            closeModal={() => openModal(false)}
          >
            <CategoryForm
              errors={errors}
              onSubmit={handleSaveCategory}
              closeModal={openModal}
              initialData={initialData}
            />
          </Modal>
        )}
      </div>
    </>
  );
}

export default Categories;

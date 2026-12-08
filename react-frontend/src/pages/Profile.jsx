import { useEffect, useState } from "react";
import ProfileUserForm from "../componentes/customer/ProfileUserForm";
import ProfileResetPassword from "../componentes/customer/ProfileResetPassword";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import OrderListHistory from "../componentes/customer/OrderListHistory";
import { useAuth } from "../context/AuthContext.jsx";
import ProfileImage from "../componentes/customer/ProfileImage.jsx";
import {API_URL} from "../services/api"

function Profile() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [errors, setErrors] = useState({});
  const [imageUrl, setImageUrl] = useState("");
  const [userOrders, setUserOrders] = useState([]);
  const [user, setUser] = useState({
    id: "",
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    profile: {
      bio: "",
      image: "",
    },
  });
  const [showOrder, setShowOrder] = useState(true);
  const [showUserInfo, setShowUserInfo] = useState(false);
  const [showRestPassword, setShowRestPassword] = useState(false);
  const [showDeleteUser, setShowDeleteUser] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  const { logout } = useAuth();

  useEffect(() => {
    if (!imagePreview.startsWith("blob:")) return;
    return () => URL.revokeObjectURL(imagePreview);
  }, [imagePreview]);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const getUserProfile = async () => {
    try {
      if (!token) {
        navigate("/login");
        return;
      }
      const res = await fetch(`${API_URL}/api/admin/profile`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) {
        throw new Error(`Request faild: ${res.status}`);
      }
      const data = await res.json();
      // console.log(data.user.profile.image);
      const staticImageUrl = `${API_URL}/images/profile/profile.png`;

      setImageUrl(
        data.user.profile == null
          ? staticImageUrl
          : `${API_URL}/images${data?.user?.profile.image}`,
      );

      setUser(data.user);
    } catch (error) {
      console.log("Error fetching profile: ", error);
    }
  };

  const getUserOrders = async () => {
    try {
      if (!token) {
        navigate("/login");
        return;
      }
      const res = await fetch(`${API_URL}/api/user/orders`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) {
        throw new Error(`Request faild: ${res.status}`);
      }

      const data = await res.json();

      if (data.success) {
        setUserOrders(data.orders);
      }
    } catch (error) {
      console.log("Error fetching profile: ", error);
    }
  };

  const handleUpdateUserInfo = async (form) => {
    if (!token) {
      console.log("No token found");
      return;
    }

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("bio", form.bio);
    formData.append("image", form.image);
    try {
      let url = `${API_URL}/api/admin/profile`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      const data = await res.json();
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
      if (res.ok) {
        toast.success(data.message);
      }
    } catch (error) {
      toast.error(error);
      console.log(error);
    }
  };

  const handleResetPassword = async (form) => {
    const payload = {
      password: form.password,
      confirmPassword: form.confirmPassword,
    };

    try {
      const res = await fetch(`${API_URL}/api/admin/profile-reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      //Display error messages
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
      if (res.ok) {
        form.password = "";
        form.confirmPassword = "";
        toast.success(data.message);
      }
    } catch (error) {
      toast.error(error);
      console.log(error);
    }
  };

  const handleDeleteUserProfile = async (user_id) => {
    try {
      if (!token) {
        navigate("/login");
        return;
      }
      const res = await fetch(`${API_URL}/api/admin/profile/user/${user_id}/delete`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) {
        throw new Error(`Request faild: ${res.status}`);
      }

      const data = await res.json();

      if (data.success) {
        toast.success(data.message, {
          position: "top-right",
          autoClose: 5000,
          closeOnClick: true,
          theme: "colored",
        });
        handleLogout();
      }
    } catch (error) {
      console.log("Error fetching profile: ", error);
    }
  };

  const handleUserInfoToggle = async () => {
    setShowUserInfo(true);
    setShowOrder(false);
    setShowRestPassword(false);
    setShowDeleteUser(false);
  };

  const handleResetPasswordToggle = async () => {
    setShowUserInfo(false);
    setShowOrder(false);
    setShowRestPassword(true);
    setShowDeleteUser(false);
  };

  const handleOrdersToggle = async () => {
    setShowUserInfo(false);
    setShowOrder(true);
    setShowRestPassword(false);
    setShowDeleteUser(false);
  };

  const handleRemoveUserToggle = async () => {
    setShowUserInfo(false);
    setShowOrder(false);
    setShowRestPassword(false);
    setShowDeleteUser(true);
  };


  useEffect(() => {
    document.title = `Bhala| ${user?.name}`;
    getUserProfile();
    getUserOrders();
  }, []);

  if (!user) {
    return <h2>Loading...</h2>;
  }

  return (
    <>
      <div className="row g-3 mb-4 profile-page">
        <div className="col-12">
          <h1 className="profile-page-title">User Profile</h1>
        </div>
        <ProfileImage
          imageUrl={imageUrl}
          imagePreview={imagePreview}
          user={user}
        />
        <div className="col-12 col-md-8 profile-content-column">
          <div className="profile-content-card">
              <ul className="nav nav-tabs profile-tabs">
                <li className="nav-item">
                  <button
                    className={`nav-link ${showOrder ? "active" : ""}`}
                    onClick={handleOrdersToggle}
                  >
                    Orders
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${showUserInfo ? "active" : ""}`}
                    onClick={handleUserInfoToggle}
                  >
                    User Info
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${showRestPassword ? "active" : ""}`}
                    onClick={handleResetPasswordToggle}
                  >
                    Password Reset
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link text-danger ${showDeleteUser ? "active" : ""}`}
                    onClick={handleRemoveUserToggle}
                  >
                    Delete user
                  </button>
                </li>
              </ul>

              <div className="profile-panel-body">
                {/* Component Display on nav click */}

                {showOrder && <OrderListHistory orders={userOrders} />}
                {showUserInfo && (
                  <ProfileUserForm
                    key={user.id}
                    onSubmit={handleUpdateUserInfo}
                    user={user}
                    errors={errors}
                    imagePreview={imagePreview}
                    setImagePreview={setImagePreview}
                  />
                )}
                {showRestPassword && (
                  <ProfileResetPassword
                    onSubmit={handleResetPassword}
                    errors={errors}
                  />
                )}

                {showDeleteUser && (
                  <div className="profile-delete-panel">
                    <h2>Delete account</h2>
                    <p>This action permanently removes your account.</p>
                    <div className="row m-0">
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDeleteUserProfile(user.id)}
                      >
                        Delete User
                      </button>
                    </div>
                  </div>
                )}
              </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;

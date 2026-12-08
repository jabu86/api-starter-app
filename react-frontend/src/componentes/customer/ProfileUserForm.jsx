// import {Link, useNavigate} from "react-router-dom";
// import {useAuth} from "../../context/AuthContext.jsx";
import { useState } from "react";
function ProfileUserForm({
  onSubmit,
  user,
  errors,
  imagePreview,
  setImagePreview,
}) {
  const [form, setForm] = useState(() => ({
    id: user.id || "",
    name: user.name || "",
    email: user.email || "",
    bio: user?.profile?.bio || "",
    image: null,
  }));
  const [isDraggingImage, setIsDraggingImage] = useState(false);
  const [imageError, setImageError] = useState("");

  const handleImageFile = (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setImageError("Choose an image file to upload.");
      return;
    }

    setImageError("");
    setForm((prev) => ({
      ...prev,
      image: file,
    }));
    setImagePreview(URL.createObjectURL(file));
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      handleImageFile(files[0]);
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleUpdateUserInfo = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  const handleImageDrop = (e) => {
    e.preventDefault();
    setIsDraggingImage(false);
    handleImageFile(e.dataTransfer.files[0]);
  };

  return (
    <section className="profile-form-panel">
      <div className="profile-form-heading">
        <h2>Personal information</h2>
        <p>Keep your account details and profile image up to date.</p>
      </div>
      <form className="profile-form" onSubmit={handleUpdateUserInfo}>
        <div className="form-group mb-3">
          <label htmlFor="name">
            <strong>Name</strong>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && (
            <div className="text-danger">{errors.name[0]}</div>
          )}
        </div>
        <div className="form-group mb-3">
          <label htmlFor="email">
            <strong>Email address</strong>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && (
            <div className="text-danger">{errors.email[0]}</div>
          )}
        </div>
        <div className="form-group mb-3">
          <label htmlFor="bio">
            <strong>Bio</strong>
          </label>
          <textarea
            id="bio"
            name="bio"
            className="form-control"
            rows={5}
            onChange={handleChange}
            value={form.bio}
          />
        </div>
        <div className="form-group mb-3">
          <label className="profile-upload-label" htmlFor="image">
            <strong>Profile image</strong>
          </label>
          <label
            className={`profile-upload-dropzone ${isDraggingImage ? "is-dragging" : ""}`}
            htmlFor="image"
            onDragOver={(e) => {
              e.preventDefault();
              setIsDraggingImage(true);
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setIsDraggingImage(false);
              }
            }}
            onDrop={handleImageDrop}
          >
            <input
              type="file"
              className="visually-hidden"
              id="image"
              name="image"
              accept="image/*"
              onChange={handleChange}
            />
            <span className="profile-upload-icon" aria-hidden="true">
              &#8682;
            </span>
            <span>
              Drag an image here or <strong>browse files</strong>
            </span>
            <small>Choose an image file to use as your profile photo.</small>
            {imagePreview && <small>New image selected</small>}
          </label>
          {(imageError || errors.image) && (
            <div className="text-danger">
              {imageError || errors.image[0]}
            </div>
          )}
        </div>
        <div className="profile-form-actions">
          <button type="submit" className="btn btn-primary">
            Save profile
          </button>
        </div>
      </form>
    </section>
  );
}

export default ProfileUserForm;

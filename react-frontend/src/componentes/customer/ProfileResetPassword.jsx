// import {Link, useNavigate} from "react-router-dom";
// import {useAuth} from "../../context/AuthContext.jsx";
import { useState } from "react";

function ProfileResetPassword({ onSubmit, errors }) {
  const [form, setForm] = useState({
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdateUserPassword = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <section className="profile-form-panel">
      <div className="profile-form-heading">
        <h2>Reset password</h2>
        <p>Choose a new password to keep your account secure.</p>
      </div>
      <form className="profile-form" onSubmit={handleUpdateUserPassword}>
        <div className="form-group mb-2">
          <label htmlFor="password">
            <strong>Password</strong>
          </label>
          <input
            type="password"
            id="password"
            name="password"
            className={`form-control ${errors.password ? "is-invalid" : ""}`}
            onChange={handleChange}
          />
          {errors.password && (
            <div className="text-danger">{errors.password[0]}</div>
          )}
        </div>
        <div className="form-group mb-2">
          <label htmlFor="confirm-password">
            <strong>Confirm password</strong>
          </label>
          <input
            type="password"
            id="confirm-password"
            name="confirmPassword"
            className={`form-control ${errors.confirmPassword ? "is-invalid" : ""}`}
            onChange={handleChange}
          />
          {errors.confirmPassword && (
            <div className="text-danger">{errors.confirmPassword[0]}</div>
          )}
        </div>

        <div className="profile-form-actions">
          <button type="submit" className="btn btn-primary">
            Update password
          </button>
        </div>
      </form>
    </section>
  );
}

export default ProfileResetPassword;

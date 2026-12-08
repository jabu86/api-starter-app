import {API_URL} from "../../services/api";
function ProfileImage({ imageUrl, imagePreview, user }) {
  return (
    <div className="col-12 col-md-4 profile-image-column">
      <section className="profile-image-card">
        <img
          className="profile-avatar"
          src={`${imagePreview ? imagePreview : imageUrl || `${API_URL}/images/profile/profile.png`}`}
          alt={`${user.name}'s profile`}
        />
        <div className="profile-image-details">
          <h2 className="profile-image-name">{user.name}</h2>
          <p className="profile-image-email">{user.email}</p>
          <span className="profile-image-caption">Your profile</span>
        </div>
      </section>
    </div>
  );
}

export default ProfileImage;

import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";

const DEFAULT_AVATAR = "https://via.placeholder.com/120?text=Avatar";

function Profile({ logout }) {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    photo: DEFAULT_AVATAR,
  });

  /* 🔄 LOAD PROFILE (page refresh aagumbodhu) */
  useEffect(() => {
    const loadProfile = async () => {
      const savedEmail = localStorage.getItem("profileEmail");
      if (!savedEmail) return;

      try {
        const ref = doc(db, "profiles", savedEmail);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          setProfile(snap.data());
        }
      } catch (err) {
        console.error("Load error", err);
      }
    };

    loadProfile();
  }, []);

  /* 🖼 IMAGE UPLOAD */
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Upload image only");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfile({ ...profile, photo: reader.result });
    };
    reader.readAsDataURL(file);
  };

  /* 💾 SAVE PROFILE */
  const saveProfile = async () => {
    if (!profile.name || !profile.email) {
      alert("Name & Email required");
      return;
    }

    try {
      await setDoc(doc(db, "profiles", profile.email), profile);
      localStorage.setItem("profileEmail", profile.email);
      alert("Profile saved successfully ✅");
    } catch (err) {
      console.error(err);
      alert("Error saving profile");
    }
  };

  /* 🔁 RESET PROFILE */
 const resetProfile = () => {
  setProfile({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
};


  return (
    <div className="container mt-4" style={{ maxWidth: 420 }}>
      <h4 className="mb-3">👤 Profile</h4>

      {/* IMAGE */}
      <div className="text-center mb-3">
        <img
          src={profile.photo}
          alt="avatar"
          className="rounded-circle border"
          width="120"
          height="120"
        />
        <br />
        <label className="btn btn-sm btn-secondary mt-2">
          Upload Image
          <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
        </label>
      </div>

      <input
        className="form-control mb-2"
        placeholder="Full Name"
        value={profile.name}
        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
      />

      <input
        className="form-control mb-2"
        placeholder="Email"
        value={profile.email}
        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
      />

      <input
        className="form-control mb-2"
        placeholder="Phone Number"
        value={profile.phone}
        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
      />

      <textarea
        className="form-control mb-3"
        placeholder="Address"
        value={profile.address}
        onChange={(e) => setProfile({ ...profile, address: e.target.value })}
      />

      <button className="btn btn-primary w-100 mb-2" onClick={saveProfile}>
        💾 Save Profile
      </button>

      <button className="btn btn-outline-danger w-100 mb-2" onClick={resetProfile}>
        🔁 Reset Profile
      </button>

      <button
  className="btn btn-danger w-100"
  onClick={() => {
    resetProfile();
    logout();
  }}
>
  🚪 Logout
</button>

    </div>
  );
}

export default Profile;

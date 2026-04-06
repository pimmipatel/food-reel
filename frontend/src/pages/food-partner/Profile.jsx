import React, { useState, useEffect, useRef } from 'react';
import '../../styles/Profile.css';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../auth/AuthContext';

const Profile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { logout, userType } = useAuth();
  const [profile, setProfile] = useState(null);
  const [videos, setVideos] = useState([]);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const loadProfile = () => {
    const endpoint = id ? `/api/food-partner/${id}` : '/api/food-partner/me';
    axios
      .get(`http://localhost:3000${endpoint}`, {
        withCredentials: true,
      })
      .then((response) => {
        setProfile(response.data.foodPartner);
        setVideos(response.data.foodPartner.foodItems || []);
      })
      .catch((err) => {
        console.error('Failed to load profile:', err);
      });
  };

  useEffect(() => {
    loadProfile();
  }, [id]);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('profileImage', file);

    try {
      await axios.post(
        'http://localhost:3000/api/food-partner/me/photo',
        formData,
        {
          withCredentials: true,
          headers: { 'Content-Type': 'multipart/form-data' },
        },
      );
      loadProfile(); // Refresh profile data after upload
    } catch (err) {
      console.error('Failed to upload profile image:', err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <main className="profile-page">
      <section className="profile-header">
        {!id && (
          <div className="profile-actions-top">
            <button
              className="profile-logout-btn"
              onClick={async () => {
                await logout(userType);
                navigate('/login');
              }}
              title="Logout from business profile"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Logout
            </button>
          </div>
        )}
        <div className="profile-meta">
          <div className="profile-avatar-container">
            <img
              className="profile-avatar"
              src={
                profile?.profileImage
                  ? profile.profileImage.startsWith('http')
                    ? profile.profileImage
                    : `http://localhost:3000${profile.profileImage}`
                  : 'https://images.unsplash.com/photo-1754653099086-3bddb9346d37?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0Nnx8fGVufDB8fHx8fA%3D%3D'
              }
              alt="profile"
            />
            {!id && (
              <div className="profile-avatar-overlay">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  disabled={uploading}
                  style={{ display: 'none' }}
                />
                <button
                  className="profile-photo-btn"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  title="Change profile photo"
                >
                  {uploading ? '...' : '📷'}
                </button>
              </div>
            )}
          </div>

          <div className="profile-info">
            <h1 className="profile-pill profile-business" title="Business name">
              {profile?.name}
            </h1>
            <p className="profile-pill profile-address" title="Address">
              {profile?.address}
            </p>
          </div>
        </div>

        <div className="profile-stats" role="list" aria-label="Stats">
          <div className="profile-stat" role="listitem">
            <span className="profile-stat-label">total meals</span>
            <span className="profile-stat-value">{videos.length}</span>
          </div>
          <div className="profile-stat" role="listitem">
            <span className="profile-stat-label">customer served</span>
            <span className="profile-stat-value">
              {profile?.customersServed}
            </span>
          </div>
        </div>
      </section>

      <hr className="profile-sep" />

      <section className="profile-grid" aria-label="Videos">
        {videos.map((v) => {
          const videoUrl = v.video?.startsWith('http') ? v.video : `http://localhost:3000${v.video}`;
          return (
            <div key={v._id || v.id} className="profile-grid-item">
              <video
                className="profile-grid-video"
                src={videoUrl}
                autoPlay
                muted
                loop
                playsInline
              ></video>
            </div>
          );
        })}
      </section>
    </main>
  );
};

export default Profile;

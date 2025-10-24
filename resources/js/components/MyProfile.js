import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from './AuthProvider';
import { useTheme } from './ThemeProvider';

export default function MyProfile() {
  const { user, setUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [profile, setProfile] = useState({ name: '', email: '', photo_url: '', background_url: '' });
  const [pwd, setPwd] = useState({ current_password: '', password: '', password_confirmation: '' });
  const [loading, setLoading] = useState(false);

  const load = async () => {
    try {
      const res = await axios.get('/api/profile');
      const u = res.data || {};
      setProfile({
        name: u.name || '',
        email: u.email || '',
        photo_url: u.photo_url || '',
        background_url: u.background_url || '',
      });
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => { load(); }, []);

  const initial = (profile.name || profile.email || 'A').charAt(0).toUpperCase();

  const saveProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.put('/api/profile', { name: profile.name, email: profile.email });
      if (res.data?.user) setUser(res.data.user);
      alert('Profile updated');
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const savePassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.put('/api/profile/password', pwd);
      alert('Password updated');
      setPwd({ current_password: '', password: '', password_confirmation: '' });
    } catch (error) {
      console.error(error);
      if (error.response?.data?.errors) {
        const messages = Object.values(error.response.data.errors).flat().join('\n');
        alert(messages);
      } else {
        alert(error.response?.data?.message || 'Failed to update password');
      }
    } finally {
      setLoading(false);
    }
  };

  const onPhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('photo', file);
    try {
      const res = await axios.post('/api/profile/photo', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      const url = res.data?.photo_url;
      setProfile(p => ({ ...p, photo_url: url }));
      setUser(u => ({ ...(u || {}), photo_url: url }));
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Failed to upload photo');
    }
  };

  const onBackgroundChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('background', file);
    try {
      const res = await axios.post('/api/profile/background', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      const url = res.data?.background_url;
      setProfile(p => ({ ...p, background_url: url }));
      setUser(u => ({ ...(u || {}), background_url: url }));
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Failed to upload background');
    }
  };

  return (
    <div className="settings">
      {profile.background_url && (
        <div style={{ height: 160, backgroundImage: `url(${profile.background_url})`, backgroundSize: 'cover', backgroundPosition: 'center', borderTopLeftRadius: 12, borderTopRightRadius: 12 }} />
      )}
      <div className="container">
        <h2 className="settings__title">My Profile</h2>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
          <div style={{ width: 80, height: 80, borderRadius: '9999px', overflow: 'hidden', background: '#93c5fd', color: '#0f172a', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, border: '3px solid rgba(0,0,0,0.08)' }}>
            {profile.photo_url ? (
              <img src={profile.photo_url} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              initial
            )}
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{profile.name || 'Administrator'}</div>
            <div style={{ color: '#475569' }}>{profile.email}</div>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <button className="btn btn--ghost" onClick={toggleTheme}>Toggle {theme === 'dark' ? 'Light' : 'Dark'} Mode</button>
          </div>
        </div>

        <div className="panel" style={{ marginBottom: 12 }}>
          <div className="panel__title">Edit Profile</div>
          <form className="settings__form" onSubmit={saveProfile}>
            <label>Name</label>
            <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />

            <label>Email</label>
            <input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />

            <div className="settings__actions">
              <button className="btn btn--primary" type="submit" disabled={loading}>{loading ? 'Saving…' : 'Save Profile'}</button>
            </div>
          </form>
        </div>

        <div className="panel" style={{ marginBottom: 12 }}>
          <div className="panel__title">Change Password</div>
          <form className="settings__form" onSubmit={savePassword}>
            <label>Current Password</label>
            <input type="password" value={pwd.current_password} onChange={(e) => setPwd({ ...pwd, current_password: e.target.value })} />
            <label>New Password</label>
            <input type="password" value={pwd.password} onChange={(e) => setPwd({ ...pwd, password: e.target.value })} />
            <label>Confirm Password</label>
            <input type="password" value={pwd.password_confirmation} onChange={(e) => setPwd({ ...pwd, password_confirmation: e.target.value })} />
            <div className="settings__actions">
              <button className="btn btn--primary" type="submit" disabled={loading}>{loading ? 'Saving…' : 'Update Password'}</button>
            </div>
          </form>
        </div>

        <div className="panel" style={{ marginBottom: 12 }}>
          <div className="panel__title">Profile Photo</div>
          <input type="file" accept="image/*" onChange={onPhotoChange} />
        </div>

        <div className="panel">
          <div className="panel__title">Profile Background</div>
          <input type="file" accept="image/*" onChange={onBackgroundChange} />
        </div>
      </div>
    </div>
  );
}

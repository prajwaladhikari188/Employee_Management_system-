
import React, { useState } from "react";
import { Save, Building2, User, Bell, Shield } from "lucide-react";

export default function Settings() {
  const [settings, setSettings] = useState({
    company: "EmployeeHub Pvt. Ltd.",
    email: "admin@employeehub.com",
    phone: "+977 9800000000",
    address: "Kathmandu, Nepal",
    notifications: true,
    emailAlerts: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Save settings through your backend API.
    console.log("Updated settings:", settings);
    alert("Settings updated in this session. Connect your API for permanent storage.");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your company profile and preferences.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="content-card settings-form">
        <div className="settings-section">
          <div className="section-heading">
            <Building2 size={22} />
            <div><h2>Company Information</h2><p>Organization details</p></div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Company Name</label>
              <input name="company" value={settings.company} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Company Email</label>
              <input type="email" name="email" value={settings.email} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input name="phone" value={settings.phone} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Address</label>
              <input name="address" value={settings.address} onChange={handleChange} />
            </div>
          </div>
        </div>

        <hr />

        <div className="settings-section">
          <div className="section-heading">
            <Bell size={22} />
            <div><h2>Notification Preferences</h2><p>Manage system notifications</p></div>
          </div>

          <label className="setting-toggle">
            <span><strong>Push Notifications</strong><small>Receive important system alerts.</small></span>
            <input type="checkbox" name="notifications" checked={settings.notifications} onChange={handleChange} />
          </label>

          <label className="setting-toggle">
            <span><strong>Email Notifications</strong><small>Receive notifications through email.</small></span>
            <input type="checkbox" name="emailAlerts" checked={settings.emailAlerts} onChange={handleChange} />
          </label>
        </div>

        <hr />

        <div className="settings-section">
          <div className="section-heading">
            <Shield size={22} />
            <div><h2>Security</h2><p>Account security and access control</p></div>
          </div>

          <button type="button" className="secondary-btn" onClick={() => alert("Connect your secure password change API.")}>
            Change Password
          </button>
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-btn">
            <Save size={17} /> Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

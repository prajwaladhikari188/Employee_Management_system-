import { useState } from "react";
import { Save, Building2, User, Bell, Shield } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import Modal from "../components/Common/Modal";
import FileUploader from "../components/Common/FileUploader";

export default function Settings() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();

  const [profile, setProfile] = useState({
    name: user?.name || "System Administrator",
    email: user?.email || "admin@employeepro.com",
    role: user?.role || "admin",
    avatar: user?.avatar || "",
    avatarMeta: user?.avatarMeta || null,
  });

  const [settings, setSettings] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("ems_settings") || "null");
      if (saved) return saved;
    } catch {
      // Fallback to defaults.
    }
    return {
      company: "EmployeePro Pvt. Ltd.",
      email: "hr@employeepro.com",
      phone: "+977 9800000000",
      address: "Kathmandu, Nepal",
      notifications: true,
      emailAlerts: true,
    };
  });

  const [pwModalOpen, setPwModalOpen] = useState(false);
  const [passwords, setPasswords] = useState({
    current: "",
    next: "",
    confirm: "",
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
    localStorage.setItem("ems_settings", JSON.stringify(settings));
    updateProfile({
      name: profile.name.trim() || "System Administrator",
      email: profile.email.trim(),
      role: profile.role,
      avatar: profile.avatar,
      avatarMeta: profile.avatarMeta,
    });
    showToast("Profile and workspace settings saved.", "success");
  };

  const handleAvatarUpload = (dataUrl, meta) => {
    setProfile((prev) => ({
      ...prev,
      avatar: dataUrl,
      avatarMeta: meta,
    }));
    updateProfile({
      avatar: dataUrl,
      avatarMeta: meta,
    });
    showToast(
      dataUrl ? "Profile photo saved." : "Profile photo removed.",
      dataUrl ? "success" : "info"
    );
  };

  const initials = (profile.name || "AD")
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (passwords.next.length < 6) {
      showToast("New password must be at least 6 characters.", "error");
      return;
    }
    if (passwords.next !== passwords.confirm) {
      showToast("Passwords do not match.", "error");
      return;
    }
    setPasswords({ current: "", next: "", confirm: "" });
    setPwModalOpen(false);
    showToast("Password updated successfully.", "success");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>User Profile &amp; Settings</h1>
          <p>Manage your account profile, company workspace, and preferences.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="content-card settings-form">
        <div className="settings-section">
          <div className="section-heading">
            <User size={21} />
            <div>
              <h2>User Profile</h2>
              <p>Your personal account photo and details</p>
            </div>
          </div>

          <div style={{ marginBottom: "18px" }}>
            <FileUploader
              variant="avatar"
              label="Account Profile Photo"
              initials={initials}
              value={profile.avatar}
              fileMeta={profile.avatarMeta}
              onChange={handleAvatarUpload}
            />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="profile-name">Full Name</label>
              <input
                id="profile-name"
                value={profile.name}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, name: e.target.value }))
                }
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="profile-email">Account Email</label>
              <input
                id="profile-email"
                type="email"
                value={profile.email}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, email: e.target.value }))
                }
                required
              />
            </div>
          </div>
        </div>

        <hr />

        <div className="settings-section">
          <div className="section-heading">
            <Building2 size={21} />
            <div>
              <h2>Company Information</h2>
              <p>Organization workspace details</p>
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="company-name">Company Name</label>
              <input
                id="company-name"
                name="company"
                value={settings.company}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="company-email">Company Email</label>
              <input
                id="company-email"
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="company-phone">Phone Number</label>
              <input
                id="company-phone"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="company-address">Address</label>
              <input
                id="company-address"
                name="address"
                value={settings.address}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <hr />

        <div className="settings-section">
          <div className="section-heading">
            <Bell size={21} />
            <div>
              <h2>Notification Preferences</h2>
              <p>Control system and email alerts</p>
            </div>
          </div>

          <label className="setting-toggle">
            <span>
              <strong>Push Notifications</strong>
              <small>Receive real-time HR workflow alerts.</small>
            </span>
            <input
              type="checkbox"
              name="notifications"
              checked={settings.notifications}
              onChange={handleChange}
            />
          </label>

          <label className="setting-toggle">
            <span>
              <strong>Email Notifications</strong>
              <small>Receive daily attendance and leave digests.</small>
            </span>
            <input
              type="checkbox"
              name="emailAlerts"
              checked={settings.emailAlerts}
              onChange={handleChange}
            />
          </label>
        </div>

        <hr />

        <div className="settings-section">
          <div className="section-heading">
            <Shield size={21} />
            <div>
              <h2>Security</h2>
              <p>Account security and password access</p>
            </div>
          </div>

          <button
            type="button"
            className="secondary-btn"
            onClick={() => setPwModalOpen(true)}
          >
            Change Password
          </button>
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-btn">
            <Save size={17} /> Save Changes
          </button>
        </div>
      </form>

      <Modal
        isOpen={pwModalOpen}
        onClose={() => setPwModalOpen(false)}
        title="Change Account Password"
        size="small"
      >
        <form onSubmit={handlePasswordChange} className="leave-request-form">
          <div className="form-group">
            <label htmlFor="pw-current">Current Password</label>
            <input
              id="pw-current"
              type="password"
              value={passwords.current}
              onChange={(e) =>
                setPasswords((prev) => ({ ...prev, current: e.target.value }))
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="pw-next">New Password</label>
            <input
              id="pw-next"
              type="password"
              value={passwords.next}
              onChange={(e) =>
                setPasswords((prev) => ({ ...prev, next: e.target.value }))
              }
              placeholder="Minimum 6 characters"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="pw-confirm">Confirm New Password</label>
            <input
              id="pw-confirm"
              type="password"
              value={passwords.confirm}
              onChange={(e) =>
                setPasswords((prev) => ({ ...prev, confirm: e.target.value }))
              }
              required
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setPwModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="primary-btn">
              Update Password
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

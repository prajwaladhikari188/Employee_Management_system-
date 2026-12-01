import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  CalendarDays,
  Wallet,
  Pencil,
  Trash2,
  Award,
  FileText,
  Eye,
  Download,
} from "lucide-react";
import { useEmployees } from "../../context/EmployeeContext";
import { useToast } from "../../context/ToastContext";
import ConfirmDialog from "../../components/Common/ConfirmDialog";
import Modal from "../../components/Common/Modal";
import { formatFileSize, getFileRecord } from "../../utils/fileUpload";

export default function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getEmployeeById, deleteEmployee } = useEmployees();
  const { showToast } = useToast();
  const employee = getEmployeeById(id);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState(null);

  if (!employee) {
    return (
      <div className="page-container">
        <div className="content-card empty-state-card">
          <h2>Employee not found</h2>
          <p>The requested employee record could not be found.</p>
          <Link to="/employees" className="primary-btn">
            <ArrowLeft size={17} /> Back to Employees
          </Link>
        </div>
      </div>
    );
  }

  const initials = (employee.name || "E")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const documents = Array.isArray(employee.documents) ? employee.documents : [];

  const handleDelete = () => {
    deleteEmployee(employee.id);
    setConfirmOpen(false);
    showToast(`${employee.name} deleted.`, "success");
    navigate("/employees");
  };

  const resolveDocDataUrl = async (doc) => {
    if (doc.dataUrl) return doc.dataUrl;
    const stored = await getFileRecord(doc.id);
    return stored?.dataUrl || "";
  };

  const handlePreviewDoc = async (doc) => {
    const dataUrl = await resolveDocDataUrl(doc);
    if (!dataUrl) {
      showToast("Unable to load file preview.", "error");
      return;
    }
    setPreviewDoc({ ...doc, dataUrl });
  };

  const handleDownloadDoc = async (doc) => {
    const dataUrl = await resolveDocDataUrl(doc);
    if (!dataUrl) {
      showToast("File data unavailable.", "error");
      return;
    }
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = doc.name || "document";
    link.click();
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <Link to="/employees" className="back-link">
            <ArrowLeft size={17} /> Back to Employees
          </Link>
          <h1>Employee Profile</h1>
          <p>Detailed employment, contact, documents, and compensation overview.</p>
        </div>

        <div className="page-header-actions">
          <span
            className={`status ${
              employee.status === "Active"
                ? "active"
                : employee.status === "On Leave"
                ? "pending"
                : "danger"
            }`}
          >
            {employee.status || "Active"}
          </span>
          <Link
            to={`/employees/add?id=${employee.id}`}
            className="secondary-btn"
          >
            <Pencil size={16} /> Edit Profile
          </Link>
          <button
            type="button"
            className="danger-outline-btn"
            onClick={() => setConfirmOpen(true)}
          >
            <Trash2 size={16} /> Delete
          </button>
        </div>
      </div>

      <section className="content-card profile-card">
        {employee.avatar ? (
          <img
            src={employee.avatar}
            alt={employee.name}
            className="profile-avatar-photo"
          />
        ) : (
          <div className="profile-avatar">{initials}</div>
        )}

        <div className="profile-header-meta">
          <div className="profile-name-row">
            <h2>{employee.name}</h2>
            <span className="emp-id-chip">
              {employee.employeeId || employee.id}
            </span>
          </div>
          <p>
            {employee.position || "N/A"} • {employee.department || "General"}
          </p>
          <small>Joined {employee.joiningDate || "N/A"}</small>
        </div>
      </section>

      <section className="content-card">
        <h2>Personal &amp; Employment Information</h2>
        <div className="details-grid">
          <div>
            <Mail size={18} />
            <span>Email Address</span>
            <strong>{employee.email || "N/A"}</strong>
          </div>
          <div>
            <Phone size={18} />
            <span>Phone Number</span>
            <strong>{employee.phone || "N/A"}</strong>
          </div>
          <div>
            <MapPin size={18} />
            <span>Location / Address</span>
            <strong>{employee.address || "N/A"}</strong>
          </div>
          <div>
            <Briefcase size={18} />
            <span>Department</span>
            <strong>{employee.department || "N/A"}</strong>
          </div>
          <div>
            <CalendarDays size={18} />
            <span>Joining Date</span>
            <strong>{employee.joiningDate || "N/A"}</strong>
          </div>
          <div>
            <Wallet size={18} />
            <span>Monthly Compensation</span>
            <strong>
              {employee.salary !== undefined && employee.salary !== ""
                ? `Rs. ${Number(employee.salary).toLocaleString("en-IN")}`
                : "N/A"}
            </strong>
          </div>
        </div>
      </section>

      <section className="content-card">
        <div className="section-heading">
          <div>
            <h2>Uploaded Documents ({documents.length})</h2>
            <p>ID proofs, resumes, offer letters, and verification files</p>
          </div>
          <Link
            to={`/employees/add?id=${employee.id}`}
            className="secondary-btn btn-compact"
          >
            Manage Files
          </Link>
        </div>

        {documents.length === 0 ? (
          <p className="text-muted">
            No documents uploaded yet. Click Manage Files to upload JPG, PNG,
            WEBP, or PDF documents from your device.
          </p>
        ) : (
          <div className="uploaded-docs-list">
            {documents.map((doc) => (
              <div className="uploaded-doc-item" key={doc.id}>
                <div className="uploaded-doc-thumb">
                  {doc.isPdf || !doc.dataUrl ? (
                    <FileText size={22} />
                  ) : (
                    <img src={doc.dataUrl} alt={doc.name} />
                  )}
                </div>

                <div className="uploaded-doc-info">
                  <strong>{doc.name}</strong>
                  <div className="uploaded-doc-meta">
                    <span>{formatFileSize(doc.size)}</span>
                    <span>•</span>
                    <span>
                      {doc.uploadedAt
                        ? new Date(doc.uploadedAt).toLocaleDateString()
                        : "Saved"}
                    </span>
                  </div>
                </div>

                <div className="uploaded-doc-actions">
                  <button
                    type="button"
                    className="secondary-btn btn-compact-upload"
                    onClick={() => handlePreviewDoc(doc)}
                  >
                    <Eye size={14} /> Preview
                  </button>
                  <button
                    type="button"
                    className="secondary-btn btn-compact-upload"
                    onClick={() => handleDownloadDoc(doc)}
                  >
                    <Download size={14} /> Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="dashboard-grid">
        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Performance Snapshot</h2>
              <p>Latest quarterly review summary</p>
            </div>
            <Award size={20} className="text-primary" />
          </div>
          <div className="overview-item">
            <Award size={18} />
            <div>
              <strong>4.6 / 5.0 Exceeds Expectations</strong>
              <small>OKR goal completion: 92% for FY 2026</small>
            </div>
          </div>
        </section>

        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Attendance &amp; Leave Balance</h2>
              <p>Current year summary</p>
            </div>
            <CalendarDays size={20} className="text-primary" />
          </div>
          <div className="overview-item">
            <CalendarDays size={18} />
            <div>
              <strong>96% On-Time Attendance</strong>
              <small>12 Annual Leave days remaining</small>
            </div>
          </div>
        </section>
      </div>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        title="Delete Employee"
        message={`Are you sure you want to delete ${employee.name}? This action cannot be undone.`}
        confirmText="Delete"
      />

      <Modal
        isOpen={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        title={previewDoc?.name || "Document Preview"}
        size="large"
      >
        {previewDoc && (
          <div className="doc-preview-modal-body">
            {previewDoc.isPdf ? (
              <iframe
                src={previewDoc.dataUrl}
                title={previewDoc.name}
                className="doc-preview-iframe"
              />
            ) : (
              <img
                src={previewDoc.dataUrl}
                alt={previewDoc.name}
                className="doc-preview-full-img"
              />
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

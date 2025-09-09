import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { FiChevronLeft, FiEdit2 } from "react-icons/fi";

export default function ViewEmployee() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:3001/api/employees/${id}`)
      .then((res) => {
        setEmployee(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch employee data");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p style={{ padding: 24 }}>Loading...</p>;
  if (error) return <p style={{ padding: 24 }}>{error}</p>;
  if (!employee) return <p style={{ padding: 24 }}>No employee found</p>;

  const photo = employee.photo_url || "https://i.pravatar.cc/120?img=65";

  const s = styles;

  return (
    <div style={s.pageWrap}>
      {/* Header */}
      <div style={s.headerRow}>
        <button onClick={() => navigate(-1)} style={s.backBtn}>
          <FiChevronLeft size={22} />
        </button>
        <h2 style={s.pageTitle}>View Employee Details</h2>
      </div>

      {/* Section Header */}
      <div style={s.sectionWrap}>
        <div style={s.sectionHeader}>
          <div style={s.sectionText}>Personal Information</div>
        </div>
        <div style={s.sectionUnderline} />
      </div>

      {/* Profile Row */}
      <div style={s.avatarRow}>
        <div style={{ position: "relative", width: 84, height: 84 }}>
          <img
            src={photo}
            alt="profile"
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 12,
              objectFit: "cover",
              display: "block",
            }}
          />
          <button
            onClick={() => navigate(`/employees/edit/${employee.id}`)}
            title="Edit photo"
            style={s.editChip}
          >
            <FiEdit2 size={14} />
          </button>
        </div>
      </div>

      {/* Details */}
      <div style={s.grid2}>
        <Field label="Name" value={employee.name} />
        <Field label="Employee ID" value={employee.employee_id} />
        <Field label="Department" value={employee.department} />
        <Field label="Designation" value={employee.designation} />
        <Field label="Project" value={employee.project} />
        <Field label="Type" value={employee.type} />
        <Field label="Status" value={employee.status} />
      </div>
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 14, color: "#666" }}>{label}</label>
      <p style={{ fontSize: 15, fontWeight: 600, margin: 0, color: "#111" }}>
        {value || "-"}
      </p>
    </div>
  );
}

const styles = {
  pageWrap: { paddingLeft: 24, paddingRight: 24 },
  headerRow: { display: "flex", alignItems: "center", gap: 8, marginBottom: 6 },
  backBtn: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    padding: 0,
    height: 28,
    width: 28,
    borderRadius: 6,
  },
  pageTitle: { margin: 0, fontSize: 24, fontWeight: 800 },
  sectionWrap: {
    borderTop: "1px solid #EFEFEF",
    marginTop: 8,
    paddingTop: 16,
    marginBottom: 8,
  },
  sectionHeader: { display: "flex", alignItems: "center", gap: 10, marginBottom: 8 },
  sectionText: { fontWeight: 700 },
  sectionUnderline: {
    height: 2,
    width: 160,
    background: "#1677FF",
    borderRadius: 2,
    marginTop: 6,
  },
  avatarRow: { display: "flex", alignItems: "center", gap: 16, marginBottom: 20 },
  grid2: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 16,
    maxWidth: 960,
  },
  editChip: {
    position: "absolute",
    right: -6,
    bottom: -6,
    width: 28,
    height: 28,
    borderRadius: 999,
    border: "none",
    background: "#1677FF",
    color: "#fff",
    cursor: "pointer",
    display: "grid",
    placeItems: "center",
    boxShadow: "0 2px 6px rgba(22,119,255,.35)",
  },
};

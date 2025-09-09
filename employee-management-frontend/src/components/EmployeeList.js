import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FiSearch, FiEye, FiEdit2, FiTrash2 } from "react-icons/fi";

export default function EmployeeList() {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  // Fetch employees
  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/employees");
      setRows(res.data || []);
    } catch (err) {
      console.error("Error fetching employees:", err);
      setRows([]);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Filter employees based on search query
  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return rows;
    return rows.filter((r) =>
      [
        r.name,
        r.employee_id,
        r.department,
        r.designation,
        r.project,
        r.type,
        r.status,
      ]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(term))
    );
  }, [rows, q]);

  // Delete employee
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await axios.delete(`http://localhost:3001/api/employees/${id}`);
      fetchEmployees(); // Refresh list
      alert("Employee deleted successfully!");
    } catch (err) {
      console.error("Error deleting employee:", err);
      alert("Failed to delete employee.");
    }
  };

  // Styles
  const s = {
    container: { padding: "40px 20px 20px 20px", background: "#F4F5F7", minHeight: "100vh" },
    toolbar: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 30 },
    title: { margin: 0, fontSize: 28, fontWeight: 700 },
    actions: { display: "flex", alignItems: "center", gap: 12 },
    searchWrap: { display: "flex", alignItems: "center", gap: 8, width: 220, padding: "8px 12px", borderRadius: 12, border: "1px solid #E5E7EB", background: "#fff" },
    searchIcon: { opacity: 0.6, fontSize: 18 },
    searchInput: { border: "none", outline: "none", width: "100%", fontSize: 14 },
    primaryBtn: { height: 42, padding: "0 18px", borderRadius: 12, background: "#1677FF", color: "#fff", border: "none", fontWeight: 600, cursor: "pointer", boxShadow: "0 2px 6px rgba(0,0,0,0.15)" },
    card: { background: "#fff", borderRadius: 14, boxShadow: "0 4px 12px rgba(0,0,0,.08)", overflow: "hidden" },
    table: { width: "100%", borderCollapse: "collapse" },
    th: { textAlign: "left", padding: "16px 20px", background: "#F7F8FA", fontWeight: 600, borderBottom: "1px solid #EDEDED" },
    tr: { borderBottom: "1px solid #F0F0F0" },
    td: { padding: "16px 20px", verticalAlign: "middle" },
    iconBtn: { border: "none", background: "transparent", cursor: "pointer", fontSize: 18, margin: "0 6px" },
  };

  return (
    <div style={s.container}>
      {/* Toolbar */}
      <div style={s.toolbar}>
        <h2 style={s.title}>Employees</h2>
        <div style={s.actions}>
          <div style={s.searchWrap}>
            <FiSearch style={s.searchIcon} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search employees..."
              style={s.searchInput}
            />
          </div>
          <Link to="/employees/add">
            <button style={s.primaryBtn}>+ Add New Employee</button>
          </Link>
        </div>
      </div>

      {/* Employee Table */}
      <div style={s.card}>
        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.th}>Name</th>
              <th style={s.th}>Employee ID</th>
              <th style={s.th}>Department</th>
              <th style={s.th}>Designation</th>
              <th style={s.th}>Project</th>
              <th style={s.th}>Type</th>
              <th style={s.th}>Status</th>
              <th style={s.th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length ? (
              filtered.map((r) => (
                <tr key={r.id} style={s.tr}>
                  <td style={s.td}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <img
                        src={r.photo_url || "https://i.pravatar.cc/40"}
                        alt={r.name}
                        style={{ width: 36, height: 36, borderRadius: "50%" }}
                      />
                      <span>{r.name}</span>
                    </div>
                  </td>
                  <td style={s.td}>{r.employee_id}</td>
                  <td style={s.td}>{r.department}</td>
                  <td style={s.td}>{r.designation}</td>
                  <td style={s.td}>{r.project}</td>
                  <td style={s.td}>{r.type}</td>
                  <td style={s.td}>{r.status}</td>
                  <td style={{ ...s.td, textAlign: "center" }}>
                    <button style={s.iconBtn} title="View" onClick={() => navigate(`/employees/view/${r.id}`)}><FiEye /></button>
                    <button style={s.iconBtn} title="Edit" onClick={() => navigate(`/employees/edit/${r.id}`)}><FiEdit2 /></button>
                    <button style={{ ...s.iconBtn, color: "#E03131" }} title="Delete" onClick={() => handleDelete(r.id)}><FiTrash2 /></button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td style={{ ...s.td, textAlign: "center" }} colSpan={8}>
                  No employees found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

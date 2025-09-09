import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { FiChevronLeft, FiEdit2 } from "react-icons/fi";

export default function EditEmployee() {
  const navigate = useNavigate();
  const { id } = useParams();
  const fileRef = useRef(null);

  const [photo, setPhoto] = useState("https://i.pravatar.cc/120?img=66");
  const [employee, setEmployee] = useState({
    name: "",
    employee_id: "",
    department: "",
    designation: "",
    project: "",
    type: "",
    status: "",
    photo_url: "",
  });

  useEffect(() => {
    axios.get(`http://localhost:3001/api/employees/${id}`)
      .then((res) => {
        setEmployee(res.data);
        if (res.data.photo_url) setPhoto(res.data.photo_url);
      })
      .catch((err) => console.error("Failed to fetch employee:", err));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee((prev) => ({ ...prev, [name]: value }));
  };

  const onPickPhoto = () => fileRef.current?.click();
  const onPhotoChosen = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setPhoto(url);
    setEmployee((prev) => ({ ...prev, photo_url: url }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:3001/api/employees/${id}`, employee)
      .then(() => {
        alert("Employee updated successfully!");
        navigate("/employees");
      })
      .catch((err) => {
        console.error("Failed to update employee:", err);
        alert("Failed to update employee. Check console.");
      });
  };

  const s = styles;

  return (
    <div style={s.pageWrap}>
      {/* Header */}
      <div style={s.headerRow}>
        <button onClick={() => navigate(-1)} style={s.backBtn}><FiChevronLeft size={22} /></button>
        <h2 style={s.pageTitle}>Edit Employee</h2>
      </div>

      {/* Avatar */}
      <div style={s.avatarRow}>
        <div style={{ position: "relative", width: 84, height: 84 }}>
          <img src={photo} alt="profile" style={{ width: "100%", height: "100%", borderRadius: 12, objectFit: "cover" }} />
          <button onClick={onPickPhoto} title="Change photo" style={s.editChip}><FiEdit2 size={14} /></button>
          <input ref={fileRef} type="file" accept="image/*" onChange={onPhotoChosen} hidden />
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={s.grid2}>
          <Field label="Name*" name="name" value={employee.name} onChange={handleChange} />
          <Field label="Employee ID*" name="employee_id" value={employee.employee_id} onChange={handleChange} />
          <Select label="Department*" name="department" value={employee.department} onChange={handleChange} options={["Design","Development","HR","QA"]}/>
          <Field label="Designation*" name="designation" value={employee.designation} onChange={handleChange} />
          <Field label="Project" name="project" value={employee.project} onChange={handleChange} />
          <Select label="Type*" name="type" value={employee.type} onChange={handleChange} options={["Office","Remote","Hybrid"]}/>
          <Select label="Status*" name="status" value={employee.status} onChange={handleChange} options={["Permanent","Contract","Intern"]}/>
        </div>

        <div style={s.btnRow}>
          <button type="button" onClick={() => navigate("/employees")} style={s.ghostBtn}>Cancel</button>
          <button type="submit" style={s.primaryBtn}>Update</button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, ...rest }) {
  return (
    <label style={ui.label}>
      {label}
      <input {...rest} style={ui.input} />
    </label>
  );
}

function Select({ label, options=[], ...rest }) {
  return (
    <label style={ui.label}>
      {label}
      <select {...rest} style={{...ui.input, appearance:"none"}}>
        <option value="">Select</option>
        {options.map((o) => (<option key={o} value={o}>{o}</option>))}
      </select>
    </label>
  );
}

const styles = {
  pageWrap:{paddingLeft:24,paddingRight:24},
  headerRow:{display:"flex",alignItems:"center",gap:8,marginBottom:6},
  backBtn:{border:"none",background:"transparent",cursor:"pointer",padding:0,height:28,width:28,borderRadius:6},
  pageTitle:{margin:0,fontSize:24,fontWeight:800},
  avatarRow:{display:"flex",alignItems:"center",gap:16,marginBottom:20},
  grid2:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,maxWidth:960},
  btnRow:{display:"flex",justifyContent:"flex-end",gap:12,marginTop:24},
  ghostBtn:{height:40,padding:"0 18px",borderRadius:10,background:"#F5F6F8",border:"1px solid #E3E6EB",cursor:"pointer",fontWeight:600},
  primaryBtn:{height:40,padding:"0 18px",borderRadius:10,background:"#1677FF",color:"#fff",border:"none",cursor:"pointer",fontWeight:700},
  editChip:{position:"absolute",right:-6,bottom:-6,width:28,height:28,borderRadius:999,border:"none",background:"#1677FF",color:"#fff",cursor:"pointer",display:"grid",placeItems:"center",boxShadow:"0 2px 6px rgba(22,119,255,.35)"},
};

const ui = {
  label:{display:"flex",flexDirection:"column",gap:6,fontSize:14,fontWeight:600},
  input:{height:40,borderRadius:10,border:"1px solid #E5E7EB",padding:"0 12px",outline:"none",fontWeight:500}
};

import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FiChevronLeft, FiUser, FiEdit2 } from "react-icons/fi";

export default function AddEmployee() {
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const [photo, setPhoto] = useState("https://i.pravatar.cc/120?img=65");
  const [form, setForm] = useState({
    name: "",
    employee_id: "",
    department: "",
    designation: "",
    project: "",
    type: "",
    status: "",
    photo_url: "",
  });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onPickPhoto = () => fileRef.current?.click();
  const onPhotoChosen = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setPhoto(url);
    setForm({ ...form, photo_url: url }); // send to backend
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    if (!form.name.trim() || !form.employee_id.trim()) {
      return alert("Please enter Name and Employee ID.");
    }

    try {
      await axios.post("http://localhost:3001/api/employees", form);
      alert("Employee added successfully!");
      navigate("/employees");
    } catch (err) {
      console.error("Add employee error:", err.response || err);
      alert("Failed to add employee. Please check backend and DB.");
    }
  };

  const s = styles;

  return (
    <div style={s.pageWrap}>
      <div style={s.headerRow}>
        <button onClick={() => navigate(-1)} style={s.backBtn}><FiChevronLeft size={22} /></button>
        <h2 style={s.pageTitle}>Add New Employee</h2>
      </div>

      <div style={s.sectionWrap}>
        <div style={s.sectionHeader}>
          <div style={s.sectionIcon}><FiUser /></div>
          <div style={s.sectionText}>Personal Information</div>
        </div>
        <div style={s.sectionUnderline} />
      </div>

      <div style={s.avatarRow}>
        <div style={{ position: "relative", width: 84, height: 84 }}>
          <img src={photo} alt="profile" style={{ width: "100%", height: "100%", borderRadius: 12, objectFit: "cover" }} />
          <button onClick={onPickPhoto} title="Change photo" style={s.editChip}><FiEdit2 size={14} /></button>
          <input ref={fileRef} type="file" accept="image/*" onChange={onPhotoChosen} hidden />
        </div>
      </div>

      <form onSubmit={onSubmit}>
        <div style={s.grid2}>
          <Field label="Name*" name="name" value={form.name} onChange={onChange} />
          <Field label="Employee ID*" name="employee_id" value={form.employee_id} onChange={onChange} />
          <Select label="Department*" name="department" value={form.department} onChange={onChange} options={["Design", "Development", "HR", "QA"]} />
          <Field label="Designation*" name="designation" value={form.designation} onChange={onChange} />
          <Field label="Project" name="project" value={form.project} onChange={onChange} />
          <Select label="Type*" name="type" value={form.type} onChange={onChange} options={["Office", "Remote", "Hybrid"]} />
          <Select label="Status*" name="status" value={form.status} onChange={onChange} options={["Permanent", "Contract", "Intern"]} />
        </div>

        <div style={s.btnRow}>
          <button type="button" onClick={() => navigate("/employees")} style={s.ghostBtn}>Cancel</button>
          <button type="submit" style={s.primaryBtn}>Confirm</button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, ...rest }) {
  return <label style={ui.label}>{label}<input {...rest} style={ui.input} /></label>;
}

function Select({ label, options = [], ...rest }) {
  return (
    <label style={ui.label}>
      {label}
      <select {...rest} style={{ ...ui.input, appearance: "none" }}>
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
  sectionWrap:{borderTop:"1px solid #EFEFEF",marginTop:8,paddingTop:16,marginBottom:8},
  sectionHeader:{display:"flex",alignItems:"center",gap:10,marginBottom:8},
  sectionIcon:{width:28,height:28,borderRadius:999,background:"#E8F1FF",color:"#1677FF",display:"grid",placeItems:"center",fontSize:14},
  sectionText:{fontWeight:700},
  sectionUnderline:{height:2,width:160,background:"#1677FF",borderRadius:2,marginTop:6},
  avatarRow:{display:"flex",alignItems:"center",gap:16,marginBottom:20},
  grid2:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,maxWidth:960},
  btnRow:{display:"flex",justifyContent:"flex-end",gap:12,marginTop:24},
  ghostBtn:{height:40,padding:"0 18px",borderRadius:10,background:"#F5F6F8",border:"1px solid #E3E6EB",cursor:"pointer",fontWeight:600},
  primaryBtn:{height:40,padding:"0 18px",borderRadius:10,background:"#1677FF",color:"#fff",border:"none",cursor:"pointer",fontWeight:700},
  editChip:{position:"absolute",right:-6,bottom:-6,width:28,height:28,borderRadius:999,border:"none",background:"#1677FF",color:"#fff",cursor:"pointer",display:"grid",placeItems:"center",boxShadow:"0 2px 6px rgba(22,119,255,.35)"}
};

const ui = { 
  label:{display:"flex",flexDirection:"column",gap:6,fontSize:14,fontWeight:600}, 
  input:{height:40,borderRadius:10,border:"1px solid #E5E7EB",padding:"0 12px",outline:"none",fontWeight:500} 
};

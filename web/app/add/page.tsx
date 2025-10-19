"use client";

import { useState } from "react";
const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function AddPlacePage() {
  const [form, setForm] = useState({
    name: "", province: "", region: "North", type: "",
    description: "", imageUrl: "", rating: 4.5
  });
  const [msg, setMsg] = useState<string>("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    const res = await fetch(`${API}/places`, {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(form)
    });
    if (res.ok) {
      const data = await res.json();
      setMsg("เพิ่มสำเร็จ!");
      window.location.href = `/places/${data.id}`;
    } else {
      const err = await res.json().catch(()=>({error:"error"}));
      setMsg(err.error || "เพิ่มไม่สำเร็จ");
    }
  };

  const change = (k: string, v: any) => setForm(prev => ({...prev, [k]: v}));

  return (
    <form onSubmit={submit} className="card" style={{flexDirection:"column", gap:12}}>
      <h2>เพิ่มสถานที่</h2>
      <input required placeholder="ชื่อสถานที่" value={form.name}
             onChange={e=>change("name", e.target.value)} style={input}/>
      <input required placeholder="จังหวัด" value={form.province}
             onChange={e=>change("province", e.target.value)} style={input}/>
      <div style={{display:"flex", gap:8}}>
        <select value={form.region} onChange={e=>change("region", e.target.value)} style={input}>
          <option>North</option><option>Northeast</option><option>Central</option>
          <option>West</option><option>East</option><option>South</option>
        </select>
        <input required placeholder="ประเภท (เช่น ทะเล/เกาะ, อุทยาน, วัด)"
               value={form.type} onChange={e=>change("type", e.target.value)} style={input}/>
      </div>
      <input placeholder="ลิงก์รูปภาพ" value={form.imageUrl}
             onChange={e=>change("imageUrl", e.target.value)} style={input}/>
      <textarea placeholder="คำอธิบาย" value={form.description}
                onChange={e=>change("description", e.target.value)}
                rows={4} style={{...input, resize:"vertical"}} />
      <button type="submit" style={{padding:"10px 16px", background:"#10b981", color:"white", border:"none", borderRadius:10}}>
        บันทึก
      </button>
      {msg && <div>{msg}</div>}
      <a href="/" style={{padding:"8px 12px", border:"1px solid #d1d5db", borderRadius:10}}>← กลับ</a>
    </form>
  );
}

const input: React.CSSProperties = { padding:"10px 12px", border:"1px solid #d1d5db", borderRadius:10, width:"100%" };

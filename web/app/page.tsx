"use client";

import { useEffect, useState } from "react";

type Place = {
  id: number; name: string; province: string; region: string; type: string;
  imageUrl?: string; rating?: number; description?: string;
};

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function HomePage() {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("");
  const [data, setData] = useState<Place[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (region) params.set("region", region);
    params.set("limit", "24");
    const res = await fetch(`${API}/places?${params.toString()}`);
    const json = await res.json();
    setData(json.data || []);
    setLoading(false);
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);

  return (
    <div>
      <div style={{display:"flex", gap:8, marginBottom:16}}>
        <input placeholder="ค้นหา: ชื่อ/จังหวัด/คำอธิบาย"
               value={q} onChange={e=>setQ(e.target.value)}
               style={{flex:1, padding:"10px 12px", border:"1px solid #d1d5db", borderRadius:10}}/>
        <select value={region} onChange={e=>setRegion(e.target.value)}
                style={{padding:"10px 12px", border:"1px solid #d1d5db", borderRadius:10}}>
          <option value="">ทุกภาค</option>
          <option value="North">North</option>
          <option value="Northeast">Northeast</option>
          <option value="Central">Central</option>
          <option value="West">West</option>
          <option value="East">East</option>
          <option value="South">South</option>
        </select>
        <button onClick={load}
                style={{padding:"10px 16px", background:"#0ea5e9", color:"white", border:"none", borderRadius:10}}>
          ค้นหา
        </button>
        <a href="/add" style={{padding:"10px 16px", background:"#10b981", color:"white", borderRadius:10}}>+ เพิ่มสถานที่</a>
      </div>

      {loading ? <p>กำลังโหลด...</p> : (
        <div className="grid">
          {data.map(p=>(
            <a key={p.id} href={`/places/${p.id}`} className="card">
              <img src={p.imageUrl || "https://picsum.photos/seed/placeholder/300/200"} alt={p.name}
                   width={120} height={90} style={{objectFit:"cover", borderRadius:10}}/>
              <div>
                <h3 style={{margin:"2px 0 6px", fontSize:18}}>{p.name}</h3>
                <div style={{color:"#6b7280", fontSize:14}}>
                  {p.province} • {p.region} • {p.type}
                </div>
                {typeof p.rating === "number" && <div style={{marginTop:6}}>⭐ {p.rating.toFixed(1)}</div>}
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

type Place = {
  id: number; name: string; province: string; region: string; type: string;
  imageUrl?: string; rating?: number; description?: string; lat?: number; lng?: number;
};

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function getPlace(id: string): Promise<Place | null> {
  const res = await fetch(`${API}/places/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export default async function PlaceDetail({ params }: { params: { id: string } }) {
  const place = await getPlace(params.id);
  if (!place) return <p style={{color:"crimson"}}>ไม่พบข้อมูล</p>;

  return (
    <div className="card" style={{flexDirection:"column"}}>
      <img src={place.imageUrl || "https://picsum.photos/seed/placeholder/1000/600"} alt={place.name}
           width={1000} height={600} style={{width:"100%", height:"auto", borderRadius:10}}/>
      <h2 style={{marginTop:10}}>{place.name}</h2>
      <div style={{color:"#6b7280"}}>{place.province} • {place.region} • {place.type}</div>
      {typeof place.rating === "number" && <div style={{marginTop:6}}>⭐ {place.rating.toFixed(1)}</div>}
      {place.description && <p style={{marginTop:10, lineHeight:1.6}}>{place.description}</p>}
      {(place.lat && place.lng) && (
        <p style={{marginTop:6, color:"#6b7280"}}>พิกัด: {place.lat}, {place.lng}</p>
      )}
      <div style={{marginTop:12}}>
        <a href="/" style={{padding:"8px 12px", border:"1px solid #d1d5db", borderRadius:10}}>← กลับ</a>
      </div>
    </div>
  );
}

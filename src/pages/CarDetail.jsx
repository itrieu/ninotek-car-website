import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Car, MapPin, Star, Users, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import client from "../api";

export default function CarDetail() {
  const { id } = useParams();
  const [car, setCar] = useState(null);

  useEffect(() => {
    client.get(`/cars/${id}`).then(({ data }) => setCar(data.car)).catch(() => {});
  }, [id]);

  if (!car) return <div className="container section">Đang tải...</div>;

  return (
    <div className="container section" style={{ maxWidth: 760 }}>
      <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#6B7280", fontSize: 13, marginBottom: 18 }}>
        <ArrowLeft size={15} /> Quay lại danh sách
      </Link>

      <div style={{ background: "#1B2430", borderRadius: 18, height: 260, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 22, overflow: "hidden" }}>
        {car.imageUrl ? (
          <img src={car.imageUrl} alt={car.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <Car size={72} color="#fff" strokeWidth={1.4} />
        )}
      </div>

      <h1 style={{ fontSize: 26, margin: "0 0 4px" }}>{car.name}</h1>
      <p style={{ color: "#6B7280", fontSize: 14, margin: "0 0 16px" }}>{car.type}</p>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginBottom: 18 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13.5 }}><Star size={15} color="#FF9000" fill="#FF9000" /> {car.rating} ({car.trips || 0} chuyến)</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13.5 }}><Users size={15} color="#6B7280" /> {car.seats} chỗ</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13.5 }}><MapPin size={15} color="#6B7280" /> {car.location}</span>
      </div>

      {car.description && <p style={{ color: "#374151", fontSize: 14, lineHeight: 1.7 }}>{car.description}</p>}

      <div style={{ background: "#fff", borderRadius: 14, padding: 18, marginTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>{car.pricePerDay?.toLocaleString("vi-VN")}đ</div>
          <div style={{ fontSize: 12, color: "#6B7280" }}>/ ngày</div>
        </div>
        <button className="btn-primary">Đặt xe qua ứng dụng NinoTek</button>
      </div>
      <p style={{ fontSize: 12, color: "#9CA3AF", marginTop: 10 }}>
        * Đặt xe hoàn tất trong app di động để xác minh GPLX và thanh toán an toàn.
      </p>
    </div>
  );
}

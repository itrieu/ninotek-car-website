import React from "react";
import { Link } from "react-router-dom";
import { Car, MapPin, Star } from "lucide-react";

export default function CarCard({ car }) {
  const available = car.status === "AVAILABLE";
  return (
    <Link to={`/car/${car.id}`} className="car-card">
      <div className="car-thumb">
        {car.imageUrl ? (
          <img src={car.imageUrl} alt={car.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <Car size={38} color="#fff" strokeWidth={1.6} />
        )}
      </div>
      <div className="car-body">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <p className="car-name">{car.name}</p>
          <span className={`plate-chip ${available ? "green" : "yellow"}`}>
            <span className="dot" />
            {available ? "Sẵn sàng" : "Đang thuê"}
          </span>
        </div>
        <p className="car-type">{car.type}</p>
        <div className="car-loc"><MapPin size={12} /> {car.location}</div>
        <div className="car-foot">
          <span className="car-price">{car.pricePerDay?.toLocaleString("vi-VN")}đ<span> /ngày</span></span>
          <span className="car-rating"><Star size={13} color="#FF9000" fill="#FF9000" /> {car.rating}</span>
        </div>
      </div>
    </Link>
  );
}

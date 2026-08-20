import React, { useEffect, useState } from "react";
import { Search, MapPin, Calendar, ShieldCheck, Wallet, Clock } from "lucide-react";
import client from "../api";
import CarCard from "../components/CarCard";

export default function Home() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState("");

  const load = async (loc) => {
    setLoading(true);
    try {
      const { data } = await client.get("/cars", { params: loc ? { location: loc } : {} });
      setCars(data.cars);
    } catch (e) {
      console.log("Không tải được danh sách xe — kiểm tra VITE_API_URL:", e.message);
      setCars([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      {/* ---- Hero ---- */}
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <span className="eyebrow">● NỀN TẢNG THUÊ XE TỰ LÁI SỐ 1</span>
            <h1>Thuê xe tự lái <em>nhanh chóng</em>,<br />an toàn & minh bạch</h1>
            <p>
              Hàng trăm xe đã xác minh từ chủ xe uy tín trên toàn quốc.
              Đặt xe chỉ trong 3 phút, nhận xe tận nơi.
            </p>
            <div className="hero-actions">
              <button className="btn-primary">Tìm xe ngay</button>
              <button className="btn-secondary">Đăng xe cho thuê</button>
            </div>
          </div>

          <div className="search-card">
            <h3>Tìm xe theo khu vực</h3>
            <div className="search-field">
              <MapPin size={16} color="#6B7280" />
              <input
                placeholder="Nhập quận / thành phố..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && load(location)}
              />
            </div>
            <div className="search-field">
              <Calendar size={16} color="#6B7280" />
              <span style={{ color: "#6B7280" }}>Chọn ngày nhận / trả xe</span>
            </div>
            <button className="btn-primary" style={{ width: "100%", display: "flex", justifyContent: "center", gap: 8 }} onClick={() => load(location)}>
              <Search size={16} /> Tìm xe
            </button>
          </div>
        </div>
      </section>

      {/* ---- Listing ---- */}
      <section className="section container">
        <div className="section-head">
          <div>
            <h2>Xe sẵn sàng cho thuê</h2>
            <p>{loading ? "Đang tải..." : `${cars.length} xe`}</p>
          </div>
        </div>
        <div className="car-grid">
          {cars.map((c) => <CarCard key={c.id} car={c} />)}
          {!loading && cars.length === 0 && (
            <p style={{ color: "#6B7280", fontSize: 13.5 }}>
              Chưa có xe nào hiển thị — kiểm tra kết nối tới backend (biến VITE_API_URL).
            </p>
          )}
        </div>
      </section>

      {/* ---- How it works ---- */}
      <section className="section container" id="how">
        <div className="section-head"><h2>Thuê xe chỉ với 3 bước</h2></div>
        <div className="steps">
          {[
            { icon: Search, title: "Tìm xe phù hợp", desc: "Lọc theo khu vực, loại xe, mức giá — xem đầy đủ hình ảnh và đánh giá thực tế." },
            { icon: ShieldCheck, title: "Đặt xe & xác minh", desc: "Xác minh GPLX nhanh chóng, đặt cọc online an toàn, chủ xe xác nhận trong ít phút." },
            { icon: Wallet, title: "Nhận xe & lên đường", desc: "Nhận xe đúng hẹn, thanh toán minh bạch, hỗ trợ 24/7 trong suốt chuyến đi." },
          ].map((s, i) => (
            <div className="step" key={i}>
              <span className="step-num">0{i + 1}</span>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer" id="footer">
        <div className="container footer-inner">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src="/logo.png" alt="NinoTek" style={{ width: 28, height: 28, borderRadius: 6 }} />
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 13.5 }}>NinoTek Car</span>
          </div>
          <small>© {new Date().getFullYear()} NinoTek. Giá trị của hình ảnh — nền tảng thuê xe tự lái.</small>
        </div>
      </footer>
    </div>
  );
}

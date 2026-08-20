import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import client from "../api";

const inputStyle = { width: "100%", padding: "11px 12px", borderRadius: 10, border: "1px solid #D8DCE1", background: "#EEF0F2", fontSize: 13.5, outline: "none" };

export default function Login() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await client.post("/auth/login", { phone, password });
      localStorage.setItem("ninotek_token", data.token);
      navigate("/");
    } catch (e) {
      setError(e?.response?.data?.error || "Đăng nhập thất bại");
    }
  };

  return (
    <div className="container" style={{ maxWidth: 380, paddingTop: 80, paddingBottom: 80 }}>
      <h2 style={{ fontSize: 22 }}>Đăng nhập</h2>
      <p style={{ color: "#6B7280", fontSize: 13, marginBottom: 22 }}>
        Dùng chung tài khoản với ứng dụng di động NinoTek.
      </p>
      <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input style={inputStyle} placeholder="Số điện thoại" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <input style={inputStyle} type="password" placeholder="Mật khẩu" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p style={{ color: "#E2574C", fontSize: 12.5 }}>{error}</p>}
        <button className="btn-primary" type="submit">Đăng nhập</button>
      </form>
    </div>
  );
}

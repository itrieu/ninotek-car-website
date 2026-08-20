# NinoTek Website

Website React (Vite) — cùng thương hiệu & kết nối chung backend/database với app di động.
Dùng để khách xem xe, tìm hiểu dịch vụ; đặt xe hoàn chỉnh (xác minh GPLX, thanh toán) thực hiện trong app.

## Chạy local

```bash
cd website
npm install
cp .env.example .env      # trỏ VITE_API_URL tới backend (mặc định http://localhost:4000/api)
npm run dev                # http://localhost:5173
```

## Build & triển khai

```bash
npm run build     # xuất ra thư mục dist/
```

Deploy `dist/` lên **Vercel**, **Netlify** hoặc **Cloudflare Pages** (kéo-thả hoặc kết nối GitHub repo đều được, có gói miễn phí). Nhớ set biến môi trường `VITE_API_URL` trỏ tới backend đã deploy (vd `https://ninotek-api.onrender.com/api`).

## Cấu trúc

- `src/pages/Home.jsx` — trang chủ, hero + danh sách xe (gọi `GET /api/cars`)
- `src/pages/CarDetail.jsx` — chi tiết xe (gọi `GET /api/cars/:id`)
- `src/pages/Login.jsx` — đăng nhập, dùng chung tài khoản với app
- `src/theme.css` — toàn bộ màu/token thương hiệu, đồng bộ với app di động

## Việc nên bổ sung

- Trang đăng ký, trang "Xe của tôi" cho chủ xe muốn quản lý từ web.
- Trang admin riêng (dashboard duyệt xe) nếu muốn quản trị từ máy tính thay vì app.
- SEO: thêm meta Open Graph, sitemap khi có tên miền chính thức.

# Stensor AI — Official Website (`stensor-web`)

Website chính thức cho **Stensor AI (Công ty TNHH Stensor Software)** — tái cấu trúc toàn bộ theo **3 trụ cột kinh doanh cốt lõi** và nhận diện biểu trưng chữ S Việt Nam (`S-TENSOR`).

## Tech Stack
- **Vite 6 + React 19 + TypeScript 5.7** (`base: './'` tương thích mọi đường dẫn GitHub Pages lẫn domain gốc `stensor.com.vn`)
- **Tailwind CSS v4** (Semantic tokens theo hướng Editorial Daylight + Inverse Midnight Navy, loại bỏ hoàn toàn hiệu ứng neon/glow kiểu AI template)
- **Lucide React** (Hệ thống vector icon đồng nhất, không dùng emoji làm icon)
- **Song ngữ VI / EN** chuyển đổi tức thì

## Chạy ở máy cá nhân (Local Development)

```bash
npm install
npm run dev
```

Build bản tĩnh hoàn chỉnh vào thư mục `dist/`:

```bash
npm run build
npm run preview
```

## Đưa lên GitHub Pages trong 1 phút

Dự án đã cấu hình sẵn `base: './'`, `public/.nojekyll`, và workflow tự động tại `.github/workflows/deploy.yml`.

1. Tạo một repository mới trên GitHub (ví dụ: `stensor-web`).
2. Chạy các lệnh sau trong thư mục dự án:
   ```bash
   git init
   git add .
   git commit -m "update"
   git branch -M main
   git remote add origin https://github.com/dhieu0901/stensor.git
   git push -u origin main
   ```
3. Trên GitHub, vào **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
4. Sau khoảng 30–45 giây, GitHub Actions sẽ tự động build và xuất bản trang demo tại `https://dhieu0901.github.io/stensor/`.

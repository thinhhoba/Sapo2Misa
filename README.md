# Sapo2Misa - Công Cụ Chuyển Đổi Dữ Liệu Sapo Sang MISA

Ứng dụng web giúp chuyển đổi dữ liệu đơn hàng / hóa đơn xuất từ phần mềm **Sapo** sang định dạng file Excel nhập khẩu tương thích 100% với **MISA AMIS** và **MISA SME.NET**.

---

## ⚠️ LƯU Ý QUAN TRỌNG KHI TẢI CODE VỀ MÁY
Ứng dụng được xây dựng bằng **React + TypeScript + Vite**. Do đó, **BẠN KHÔNG THỂ kích chuột đôi trực tiếp vào file `index.html` để chạy trên trình duyệt** (trình duyệt sẽ báo lỗi module/CORS hoặc màn hình trắng).

Để chạy ứng dụng trên máy tính cá nhân, bạn cần cài đặt **Node.js** và chạy qua lệnh `npm`.

---

## 🚀 HƯỚNG DẪN CÁCH CHẠY ỨNG DỤNG TRÊN MÁY TÍNH

### Bước 1: Cài đặt Node.js (Nếu máy chưa có)
- Tải và cài đặt Node.js (phiên bản 18 trở lên) tại: [https://nodejs.org](https://nodejs.org)

### Bước 2: Giải nén & Mở thư mục dự án
- Giải nén file ZIP đã tải về.
- Mở cửa sổ **Terminal** (trên macOS/Linux) hoặc **Command Prompt / PowerShell / VS Code Terminal** (trên Windows) tại thư mục dự án vừa giải nén.

### Bước 3: Cài đặt các thư viện (Dependencies)
Gõ lệnh sau và nhấn **Enter**:
```bash
npm install
```

### Bước 4: Khởi chạy ứng dụng
Có 2 cách chạy:

#### Cách 1: Chạy Server đầy đủ (Khuyên dùng - Có tính năng AI Gợi Ý Cột)
```bash
npm run dev
```
Sau đó truy cập địa chỉ: **`http://localhost:3000`** trên trình duyệt (Chrome, Edge, Firefox...).

#### Cách 2: Chạy Giao diện thuần (Vite Dev Server)
```bash
npm run dev:vite
```
Sau đó truy cập địa chỉ được hiển thị trong terminal (thường là `http://localhost:3000` hoặc `http://localhost:5173`).

---

## 📦 HƯỚNG DẪN XUẤT BẢN / BUILD PRODUCT (Tùy chọn)

Nếu muốn đóng gói để chạy sản phẩm chính thức:
```bash
# 1. Build mã nguồn
npm run build

# 2. Khởi chạy server production
npm start
```

---

## ✨ CÁC TÍNH NĂNG CHÍNH
1. **Đọc File Sapo linh hoạt**: Tự động nhận diện ma trận bảng Sapo (kể cả file có hàng gộp, tiêu đề tiếng Việt).
2. **Loại bỏ dấu gạch ngang số chứng từ**: Tự động chuyển `BH-11401` hoặc `11401` thành `BH11401`.
3. **Chuẩn hóa Khách Lẻ / Khách Có Mã Thuế**: Thêm tiền tố *"Bán cho người tiêu dùng - "* tự động cho khách không có MST.
4. **Hạch toán tài khoản kế toán**: Khởi tạo tài khoản Nợ 1111/1121/131, Tài khoản Có 5111, Thuế GTGT 33311.
5. **Khớp Danh Mục MISA**: Nạp bảng Khách Hàng và Vật Tư từ MISA để tự động map mã chính xác.
6. **Xuất File Excel MISA**: Xuất file chuẩn mẫu nhập khẩu bán hàng của MISA AMIS / SME.NET.


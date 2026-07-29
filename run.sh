#!/bin/bash
echo "========================================================"
echo "  SAPO2MISA - UNG DUNG CHUYEN DOI DU LIEU SAPO SANG MISA"
echo "========================================================"
echo ""

if ! command -v node &> /dev/null; then
    echo "[LOI] Máy tính của bạn chưa cài đặt Node.js!"
    echo "Vui lòng tải và cài đặt Node.js tại: https://nodejs.org"
    exit 1
fi

if [ ! -d "node_modules" ]; then
    echo "Đang cài đặt thư viện (npm install)..."
    npm install
fi

echo ""
echo "Đang khởi chạy Sapo2Misa local application server..."
echo "Địa chỉ truy cập: http://localhost:3000"
echo ""

if command -v open &> /dev/null; then
    open http://localhost:3000 &
elif command -v xdg-open &> /dev/null; then
    xdg-open http://localhost:3000 &
fi

npm run dev

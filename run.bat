@echo off
setlocal enabledelayedexpansion
title Sapo2Misa Local App Launcher

echo ========================================================
echo   SAPO2MISA - UNG DUNG CHUYEN DOI DU LIEU SAPO SANG MISA
echo ========================================================
echo.

:: 1. Auto-register standard Node.js installation paths to PATH if missing
if exist "C:\Program Files\nodejs" (
    set "PATH=C:\Program Files\nodejs;%PATH%"
)
if exist "%APPDATA%\npm" (
    set "PATH=%APPDATA%\npm;%PATH%"
)

:: 2. Check Node.js availability
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [LOI / CHUA NHAN PATH] Khong tim thay Node.js trong he thong!
    echo.
    echo HUONG DAN KHAC PHUC SAN CÓ:
    echo 1. Neu ban CHUA cai Node.js: Vui long tai & cai dat Node.js tai https://nodejs.org (Ban LTS).
    echo 2. Neu ban DA cai Node.js xong: Vui long RESTART (Khoi dong lai máy tinh) de Windows cap nhat bien moi truong PATH.
    echo 3. Chay thu lenh trong Command Prompt: Mo CMD tai thu muc nay va go: npm run dev
    echo.
    echo Nhan phim bat ky de thoat...
    pause >nul
    exit /b 1
)

echo [OK] Da phat hien phien ban Node.js:
node -v
echo.

:: 3. Install dependencies if node_modules is missing
if not exist "node_modules" (
    echo [THONG BAO] Chua phat hien thu muc node_modules. Dang tien hanh cai dat thu vien (npm install)...
    echo Qua trinh nay co the mat tu 1-2 phut. Vui long cho...
    call npm install
    if %errorlevel% neq 0 (
        echo.
        echo [LOI] Qua trinh npm install bi loi!
        echo Vui long kiem tra ket noi Internet hoac thu mo 'cmd' bang quyen Administrator.
        echo.
        echo Nhan phim bat ky de xem chi tiet...
        pause
        exit /b 1
    )
    echo [OK] Cai dat thu vien thanh cong!
)

:: 4. Start local server & open browser
echo.
echo [DANG KHOI CHAY] Dang khoi dong server noi bo Sapo2Misa...
echo Dia chi truy cap: http://localhost:3000
echo.
echo (Cua so nay se duy tri server. De dung ung dung, hay dong cua so CMD nay)
echo.

:: Open browser after 3 seconds
start /b cmd /c "timeout /t 3 /nobreak >nul && start http://localhost:3000"

:: Start Vite dev server
call npm run dev

if %errorlevel% neq 0 (
    echo.
    echo [LOI] Server bi gian段 hoac khong the khoi chay!
    echo Thu chay bang lenh: npx vite --host 0.0.0.0 --port 3000
    echo.
    pause
)

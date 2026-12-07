@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo =====================================
echo   RYVEX Messenger - Lightning Studio
echo =====================================
if not exist .env.local (
  copy .env.example .env.local >nul
  echo فایل .env.local ساخته شد. آن را با اطلاعات Supabase تکمیل کن.
  notepad .env.local
)
echo.
echo در حال نصب بسته‌ها...
call npm install
if errorlevel 1 (
  echo نصب ناموفق بود. اتصال اینترنت و Node.js 22 را بررسی کن.
  pause
  exit /b 1
)
echo.
echo نصب تمام شد. برای اجرا دستور npm run dev را بزن.
pause

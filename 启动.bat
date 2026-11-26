@echo off
rem 词境远征 · WORD REALM 启动脚本
rem 在本地启动 HTTP 服务器，用于离线应用测试与演示
rem 支持 file:// 直接打开，但建议使用本脚本启动服务器以避免浏览器安全限制

set PORT=8125
set DIR=%~dp0

echo.
echo ==========================================
echo 词境远征 · WORD REALM 启动中...
echo 端口: %PORT%
echo 访问地址: http://127.0.0.1:%PORT%/
echo.
echo 按 Ctrl+C 停止服务器
echo.

pushd "%DIR%"
python -m http.server %PORT% --bind 127.0.0.1
popd
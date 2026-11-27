@echo off
title TikTok Studio Uploader - Psychology Says #2
echo ==============================================================
echo  TikTok Studio Uploader: Psychology Says #2 (Case File #02)
echo  URL: https://www.tiktok.com/tiktokstudio/upload?from=webapp
echo ==============================================================
echo.
"C:\TrainAi\VideoEdit\hive\bin\hive-node.cmd" "%~dp0upload_tiktok.cjs" %*
if errorlevel 1 (
  echo.
  echo [!] Upload script exited with an error. Check the browser window or message above.
  pause
)

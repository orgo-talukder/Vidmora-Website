@echo off
setlocal EnableExtensions EnableDelayedExpansion
title Vidmora Website - Push to GitHub
chcp 65001 >nul 2>&1

:: Enable ANSI colors on Windows 10/11
reg add HKCU\Console /v VirtualTerminalLevel /t REG_DWORD /d 1 /f >nul 2>&1
for /F "tokens=1,2 delims=#" %%a in ('"prompt #$H#$E# & echo on & for %%b in (1) do rem"') do set "ESC=%%b"
set "C_RESET=%ESC%[0m"
set "C_BOLD=%ESC%[1m"
set "C_WHITE=%ESC%[97m"
set "C_CYAN=%ESC%[96m"
set "C_GREEN=%ESC%[92m"
set "C_YELLOW=%ESC%[93m"
set "C_RED=%ESC%[91m"
set "C_GRAY=%ESC%[90m"

cd /d "%~dp0"
set "SITE_DIR=%~dp0"

cls
echo:
echo  !C_CYAN!============================================================!C_RESET!
echo   !C_WHITE!!C_BOLD!VIDMORA WEBSITE - GITHUB PUSH!C_RESET!
echo  !C_CYAN!============================================================!C_RESET!
echo:

:: 1. Check Git
where git >nul 2>&1
if errorlevel 1 (
    echo   !C_RED![ERROR]!C_RESET! Git is not installed.
    echo   Download: https://git-scm.com/downloads
    goto :END
)

:: 2. Check if website\ has its own Git repo
if not exist "%SITE_DIR%.git" (
    echo   !C_YELLOW![NEW]!C_RESET! No Git repository found in website\ folder.
    set "INIT_OK="
    set /p "INIT_OK=  Create new Git repo here? (Y/n): "
    if /i "!INIT_OK!"=="n" goto :END
    git init >nul 2>&1
    git branch -M main >nul 2>&1
    echo   !C_GREEN![OK]!C_RESET! Git repo created.
    echo:
)

:: 3. Check Remote URL (only ask if not connected yet)
set "ORIGIN_URL="
for /f "delims=" %%u in ('git remote get-url origin 2^>nul') do set "ORIGIN_URL=%%u"
if defined ORIGIN_URL goto :REPO_READY

echo   !C_YELLOW![SETUP]!C_RESET! No GitHub repository connected yet.
:ASK_REMOTE
set "REMOTE_URL="
set /p "REMOTE_URL=  Paste GitHub Repo URL: "
if "!REMOTE_URL!"=="" (
    echo   !C_RED![!] Please enter a valid GitHub URL.!C_RESET!
    goto :ASK_REMOTE
)
git remote add origin "!REMOTE_URL!" >nul 2>&1
if errorlevel 1 (
    echo   !C_RED![ERROR]!C_RESET! Invalid URL. Try again.
    goto :ASK_REMOTE
)
set "ORIGIN_URL=!REMOTE_URL!"
echo   !C_GREEN![OK]!C_RESET! Connected!
echo:

:REPO_READY
set "CURRENT_BRANCH="
for /f "delims=" %%b in ('git rev-parse --abbrev-ref HEAD 2^>nul') do set "CURRENT_BRANCH=%%b"
if "!CURRENT_BRANCH!"=="" set "CURRENT_BRANCH=main"
if "!CURRENT_BRANCH!"=="HEAD" set "CURRENT_BRANCH=main"

echo   !C_GREEN!Repo   :!C_RESET! !C_CYAN!!ORIGIN_URL!!C_RESET!
echo   !C_GREEN!Branch :!C_RESET! !C_WHITE!!CURRENT_BRANCH!!C_RESET!
echo  !C_GRAY!------------------------------------------------------------!C_RESET!
echo:

:: 4. Show changed files
echo   !C_BOLD!Changed Files:!C_RESET!
set "TMP_STATUS=%TEMP%\vidmora_web_status.tmp"
git status --short > "%TMP_STATUS%" 2>&1
set "LINE_COUNT=0"
for /f %%i in ('type "%TMP_STATUS%" ^| find /c /v ""') do set "LINE_COUNT=%%i"

if !LINE_COUNT! equ 0 (
    del "%TMP_STATUS%" >nul 2>&1
    echo   !C_GREEN![OK] No new changes to commit.!C_RESET!
    echo:
    goto :DO_PUSH_ASK
)

for /f "usebackq delims=" %%L in ("%TMP_STATUS%") do (
    echo     %%L
)
del "%TMP_STATUS%" >nul 2>&1
echo:
echo  !C_GRAY!------------------------------------------------------------!C_RESET!
echo:

:: 5. Simple Commit Message (1 prompt only)
set "COMMIT_MSG="
set /p "COMMIT_MSG=  Commit message (Enter = Update website): "
if "!COMMIT_MSG!"=="" set "COMMIT_MSG=Update website"

echo:
set "PUSH_OK="
set /p "PUSH_OK=  Commit and push to GitHub now? (Y/n): "
if /i "!PUSH_OK!"=="n" (
    echo   !C_GRAY!Cancelled.!C_RESET!
    goto :END
)

echo:
echo   !C_YELLOW!Saving and uploading to GitHub...!C_RESET!
git add -A
git commit -m "!COMMIT_MSG!"
if errorlevel 1 (
    echo   !C_RED![ERROR]!C_RESET! Commit failed.
    goto :END
)
goto :PUSH_NOW

:DO_PUSH_ASK
set "PUSH_OK="
set /p "PUSH_OK=  Push existing commits to GitHub? (Y/n): "
if /i "!PUSH_OK!"=="n" goto :END

:PUSH_NOW
echo:
git push -u origin "!CURRENT_BRANCH!"
if errorlevel 1 (
    echo:
    echo   !C_RED![ERROR]!C_RESET! Push failed. Check GitHub login or internet.
    goto :END
)

echo:
echo  !C_GREEN!============================================================!C_RESET!
echo   !C_GREEN!!C_BOLD![OK] Website pushed to GitHub successfully!!C_RESET!
echo  !C_GREEN!============================================================!C_RESET!
echo:

:END
pause
endlocal

@echo off
setlocal EnableExtensions EnableDelayedExpansion
title Vidmora Website - Auto Pull from GitHub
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
set "DEFAULT_REPO=https://github.com/orgo-talukder/Vidmora-Website"
set "GIT_MERGE_AUTOEDIT=no"

cls
echo:
echo  !C_CYAN!============================================================!C_RESET!
echo   !C_WHITE!!C_BOLD!VIDMORA WEBSITE - GITHUB AUTO PULL!C_RESET!
echo  !C_CYAN!============================================================!C_RESET!
echo:

:: 1. Check Git
where git >nul 2>&1
if errorlevel 1 (
    echo   !C_RED![ERROR]!C_RESET! Git is not installed.
    echo   Download: https://git-scm.com/downloads
    goto :END
)

:: 2. Initialize Git repo automatically if missing
if not exist "%SITE_DIR%.git" (
    echo   !C_YELLOW![SETUP]!C_RESET! Initializing Git repository...
    git init >nul 2>&1
    git branch -M main >nul 2>&1
)

:: 3. Connect origin automatically if missing
set "ORIGIN_URL="
for /f "delims=" %%u in ('git remote get-url origin 2^>nul') do set "ORIGIN_URL=%%u"
if not defined ORIGIN_URL (
    git remote add origin "!DEFAULT_REPO!" >nul 2>&1
    set "ORIGIN_URL=!DEFAULT_REPO!"
)

:: 4. Detect Current Branch
set "CURRENT_BRANCH="
for /f "delims=" %%b in ('git rev-parse --abbrev-ref HEAD 2^>nul') do set "CURRENT_BRANCH=%%b"
if "!CURRENT_BRANCH!"=="" set "CURRENT_BRANCH=main"
if "!CURRENT_BRANCH!"=="HEAD" set "CURRENT_BRANCH=main"

echo   !C_GREEN!Repo   :!C_RESET! !C_CYAN!!ORIGIN_URL!!C_RESET!
echo   !C_GREEN!Branch :!C_RESET! !C_WHITE!!CURRENT_BRANCH!!C_RESET!
echo  !C_GRAY!------------------------------------------------------------!C_RESET!
echo:

:: 5. Abort any stuck/incomplete merge from before
if exist "%SITE_DIR%.git\MERGE_HEAD" (
    echo   !C_YELLOW![INFO] Previous incomplete merge found. Cleaning up...!C_RESET!
    git merge --abort >nul 2>&1
    echo   !C_GREEN![OK] Merge aborted. Ready for fresh pull.!C_RESET!
    echo:
)

:: 6. Auto Pull without opening any editor (no vim / no merge prompt)
echo   !C_YELLOW!Pulling latest changes from GitHub...!C_RESET!
echo:
git -c core.editor=true pull --no-edit --ff-only origin "!CURRENT_BRANCH!" 2>nul
if errorlevel 1 (
    echo   !C_YELLOW!Fast-forward not possible. Fetching and resetting to remote...!C_RESET!
    git fetch origin "!CURRENT_BRANCH!" 2>nul
    git reset --hard origin/!CURRENT_BRANCH!
    if errorlevel 1 (
        echo:
        echo  !C_RED!============================================================!C_RESET!
        echo   !C_RED![ERROR] Pull failed. Check internet connection.!C_RESET!
        echo  !C_RED!============================================================!C_RESET!
        echo:
        goto :END
    )
)

echo:
echo  !C_GREEN!============================================================!C_RESET!
echo   !C_GREEN!!C_BOLD![OK] Website repo pulled successfully!!C_RESET!
echo  !C_GREEN!============================================================!C_RESET!
echo:

:END
pause
endlocal

# PwnStay Desktop — Installation & EXE Return Codes Documentation

Official installer documentation for **PwnStay Desktop** (`PwnStay-Setup-1.0.0.exe`, Windows x64 NSIS Installer), including silent installation switches and return/exit codes for Microsoft Store / enterprise deployment.

## Installer Details

- **Package Name:** `PwnStay-Setup-1.0.0.exe`
- **Architecture:** Windows x64 (`x86_64`)
- **Installer Technology:** NSIS (Nullsoft Scriptable Install System)
- **Installation Scope:** Per-user (`%LocalAppData%\Programs\PwnStay`)

## Silent Installation & Uninstallation Switches

> **Note:** NSIS command-line switches are **case-sensitive** (`/S` must be uppercase).

| Action | Command / Switch | Description |
| :--- | :--- | :--- |
| **Silent Install** | `PwnStay-Setup-1.0.0.exe /S` | Installs PwnStay silently without UI prompts. |
| **Silent Install (Custom Path)** | `PwnStay-Setup-1.0.0.exe /S /D=C:\Path\To\PwnStay` | Installs silently to a custom directory (`/D=` must be the last argument, without quotes). |
| **Silent Uninstall** | `"%LocalAppData%\Programs\PwnStay\Uninstall PwnStay.exe" /S` | Uninstalls PwnStay silently without UI prompts. |

## EXE Return Codes (Exit Codes)

The `PwnStay-Setup-1.0.0.exe` installer returns standard NSIS / Windows exit codes upon completion:

| Return Code | Status | Meaning / Behavior |
| :---: | :--- | :--- |
| **`0`** | **Success** | Installation completed successfully with no errors. |
| **`1`** | **Aborted by User** | Installation was cancelled by the user before completion. |
| **`2`** | **Aborted by Error / Script** | Installation was aborted due to an error, invalid parameters, or insufficient permissions. |
| **`3010`** | **Success (Reboot Required)** | Installation succeeded; a system restart is recommended to complete file updates. |
| **Other non-zero** | **Failure** | Unexpected system or Windows runtime error prevented installation. |

## Support & Links

- **GitHub Releases:** [https://github.com/pawandhiwar/PwnStay/releases](https://github.com/pawandhiwar/PwnStay/releases)
- **Official Website:** [https://pawandhiwar.github.io/PwnStay/](https://pawandhiwar.github.io/PwnStay/)
- **Contact:** `pawandhiwar7@gmail.com`

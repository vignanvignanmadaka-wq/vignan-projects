<div align="center">

<img src="assets/showcase-banner.svg" alt="Vignan — Project Showcase Hub" width="100%" />

<br /><br />

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111827)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-10b981?style=for-the-badge)
[![License: MIT](https://img.shields.io/badge/License-MIT-0284c7?style=for-the-badge)](LICENSE)

</div>

---

A lightweight, zero-build personal portfolio workspace built for **Vignan Madaka** to organize, search, filter, and showcase software projects—complete with pre-linked repositories, dark/light themes, and portable JSON backup.

## Highlights

- **Pre-Seeded Portfolio Pack**: Ships out of the box with live repository cards for [HireTrack](https://github.com/vignanvignanmadaka-wq/hiretrack-fullstack), [DocuMind](https://github.com/vignanvignanmadaka-wq/documind-rag), [SyncBoard](https://github.com/vignanvignanmadaka-wq/syncboard-realtime), [SkillLink](https://github.com/vignanvignanmadaka-wq/skilllink-marketplace), [RateGuard](https://github.com/vignanvignanmadaka-wq/rateguard-gateway), [DevCheck CLI](https://github.com/vignanvignanmadaka-wq/devcheck-cli), and [ModGuard](https://github.com/vignanvignanmadaka-wq/modguard-salesforce).
- **Add, Edit & Delete Projects**: Manage title, category (`Web App`, `AI / ML`, `Mobile`, `CLI / Tool`, `Design`, `Other`), status (`Live`, `In Progress`, `Concept`, `Archived`), tech stack tags, Live Demo & GitHub links, featured pinning, and custom covers (curated gradients, image URLs, or uploaded screenshots).
- **Instant Discovery**: Real-time keyword search, category tabs, status filtering, grid/list layout switcher, and sort options.
- **Persistent Local Storage & Portable JSON**: Automatically persists projects, profile metadata, and theme state in `localStorage`, with one-click JSON export/import.
- **Dark & Light Themes**: Seamless theme toggle in the top bar.

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `/` | Focus the project search bar |
| `Escape` | Close open project/detail/profile modals |

## Project Structure

```text
vignan-projects/
├── assets/
│   └── showcase-banner.svg   # Header graphic for documentation
├── index.html                # Semantic workspace layout & modals
├── styles.css                # Responsive dark/light themes & card layouts
├── app.js                    # State management, search/filter, JSON import/export
├── serve.ps1                 # Zero-dependency PowerShell static dev server
└── README.md
```

## Running Locally

### Option 1 — Open Directly
Double-click `index.html` to launch it immediately in any modern browser.

### Option 2 — Local PowerShell Server
```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```
Then open `http://localhost:4173/`.

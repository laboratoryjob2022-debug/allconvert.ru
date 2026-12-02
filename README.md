# 🚀 AllConvert — Private, Browser-Based File Converter

> Convert videos, audio, images, and documents 100% locally in your browser. No server uploads, no queues, no file tracking.

👉 **Try it now:** [https://allconvert.ru/](https://allconvert.ru/) · [All Supported Formats](https://allconvert.ru/formats/)

[English](README.md) | [Русский](README.ru.md)

---

AllConvert is a client-side web converter engineered to process videos, audio, images, and documents directly inside your browser using **WebCodecs**, **WebAssembly**, and native Browser APIs.

Traditional online converters force you to upload private files to remote servers, wait in queues, or hit 100–500 MB paywalls. AllConvert runs conversion tasks **locally on your device**, ensuring complete privacy and zero cloud transfers.

## ✨ Key Features

- 🔒 **100% Client-Side Privacy:** Your files **NEVER** leave your device. All decoding and encoding happen locally. You can even disconnect from the internet after loading the page.
- 🎬 **Large Video Support (1.5+ GB) & Disk Streaming:** Desktop Chromium browsers (Chrome, Edge, Brave, etc.) stream 300 MB – 1.5+ GB video conversions (MP4, MOV, MKV, WebM) **directly to disk** via the File System Access API without exhausting browser RAM.
- ⚡ **Hardware Acceleration:** Utilizes native **WebCodecs** for GPU-accelerated video transcoding while preserving original resolution and high frame rates (60–120 FPS).
- 🚫 **No Server Limits or Accounts:** No registration, no watermarks, no subscriptions, and no arbitrary upload caps (non-streamed FFmpeg.wasm fallback depends only on available device RAM).
- 📦 **Batch Processing & ZIP Export:** Select multiple files, assign individual or batch target formats, and download everything at once as a ZIP archive.

---

## 📂 Supported Formats

| Category | Formats |
| :--- | :--- |
| **Video** | MP4, WebM, MOV, MKV, AVI, GIF *(Streamed 1.5+ GB support for MP4/MOV/MKV/WebM)* |
| **Audio** | MP3, WAV, AAC, FLAC, OGG, M4A, OPUS, AIFF *(Instant audio extraction from video)* |
| **Images** | PNG, JPG/JPEG, WebP, AVIF, HEIC (iPhone), TIFF, SVG, ICO, BMP |
| **Documents** | PDF, DOCX, XLSX, XLS, CSV, TXT, JSON, XML, Markdown, EPUB *(Beta/Experimental)* |

> ⚠️ **Note on Document Conversion:** Document parsing (PDF/DOCX) via WebAssembly is under active development. Complex layouts or custom embedded fonts may occasionally vary in the output document.

---

## 🛠️ Built With

* **React** + **TypeScript**
* **WebCodecs API** (`mediabunny`, `mp4box`, `webm-muxer`)
* **WebAssembly (WASM)** & **FFmpeg WASM**
* **Web Audio API**, **Canvas API**, **PDF.js / pdf-lib**, & **JSZip**

---

## 🤝 Feedback & Issues

Found a bug or have a feature request? Please open an issue on GitHub with:
1. Input and target formats.
2. Your browser and OS version.
3. Approximate file size.

*(Please do not attach private or sensitive files to issue reports).*

---
*Open-source client-side media & document converter — [allconvert.ru](https://allconvert.ru/)*

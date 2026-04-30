# OpenDash Prototype

This is a web-based functional prototype of **OpenDash**, a professional API Documentation Browser and Code Snippet Manager for macOS.

## Native Project Architecture
The real application architecture for macOS is located in the `/native-reference/` directory. It includes:
- `SearchManager.swift`: High-performance SQLite FTS5 search engine.
- `SnippetManager.swift`: Global text expansion service using macOS Accessibility APIs.

## Web Prototype Features
- **3-Column macOS Layout**: Recreating the professional look and feel of modern Mac applications.
- **Real-time Documentation Search**: Demonstrating the instant-filtering experience characteristic of Dash.
- **Snippet Management UI**: A workspace to manage code templates and triggers.
- **Responsive Docs Viewer**: A clean, technical documentation rendering interface.

## Tech Stack
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS 4.0
- **Icons**: Lucide React
- **Animations**: Motion (Framer Motion)
- **Typography**: Inter (Sans), JetBrains Mono (Monospace)

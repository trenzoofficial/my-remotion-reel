# Horus Remotion Reel Template

Starter **9:16 (1080×1920, 30fps)** Remotion template inspired by the hybrid UI-mockup YouTube automation reel style:

- Persistent top **YouTube Search Bar** with animated typing queries
- Tilted dark **Thumbnail Wall** background
- Floating **3D Play Button** hook scene
- 11-key **`/yt-*` Mechanical Keycap Grid** with red under-glow
- Live typewriter **`SCRIPT` card**
- **YouTube Packaging Card** with split thumbnail preview and score badge
- Bold **keyword-highlighted captions**
- Ready-to-run **GitHub Actions** MP4 render pipeline (`.github/workflows/render.yml`)

## Quick Start in Horus (Android)

1. Unzip or push this folder into a GitHub repo, then clone it inside Horus under `/workspace/projects`.
2. Open **Claude Code**, **Codex**, or **OpenCode** inside Horus and edit `src/Root.tsx` (`defaultReelProps`) to change the script, commands, captions, and titles.
3. **Recommended render path (Cloud):** Push changes to `main` on GitHub. Go to your repo → **Actions** → **Render Remotion Reel** → download `youtube-automation-reel` (`out/video.mp4`) from Artifacts.
4. **Local render option:** If you chose **Debian** in Horus (Alpine/musl is unsupported for Chrome Headless Shell), you can install dependencies (`npm install`) and run `npm run render` (uses H.264).

## Type Check

```bash
npm run typecheck
```

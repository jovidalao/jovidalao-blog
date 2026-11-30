# Peelday website screenshots

Refreshed on 2026-11-30 against Peelday v1.2.1 (`/Users/jovi/Code/peelday/Peelday`, live on App Store 2026-11-28).
Captured directly from the live `iPhone 17 Pro` (`iOS 26.5`) simulator framebuffer with clean `9:41` status bar and native safe-area insets in both English (`en/`) and Simplified Chinese (`zh/`), resized to `960 × 2088` WebP (quality 88).

| Website asset | Screen |
| --- | --- |
| `{en,zh}/page.webp` | Live decorated v1.2.1 diary page (`ContentView`) |
| `{en,zh}/maker.webp` | Live Make Sticker workbench (`SmartImageCreatorView`) |
| `{en,zh}/calendar.webp` | Live swipeable month calendar with sticker previews and Memory Wall entry |
| `{en,zh}/paper.webp` | Live per-page paper & color picker (`PagePaperPanel`) on Gingham Blush |
| `{en,zh}/memory-wall.webp` | Live 2-column masonry Memory Wall (`DiaryOverviewView`) across varied papers |
| `{en,zh}/empty.webp` | Live v1.2.1 blank diary page with hand-drawn `EmptyCanvasScene` illustration |
| `{en,zh}/widget.webp` | v1.2.1 Home Screen medium & small widgets with serif date header, camera button and sticker collage |

All phones on `peelday.jovidalao.com` and `jovidalao.com` are framed with Apple's official iPhone 16 Pro Black Titanium bezel (`public/converloop/devices/iphone-16-pro-black-titanium.webp`) via `src/components/converloop/Shot.tsx`.

Pages import these captures through `src/lib/peelday-shots.ts`. Next.js emits content-hashed `/_next/static/media/` URLs, so replacing an image also changes its URL and avoids stale browser caches.

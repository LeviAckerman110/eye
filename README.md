# Driver Safety AI — Professional Foundation (PWA)

## Run
- Deploy this folder to an HTTPS static host (for example GitHub Pages or Cloudflare Pages).
- Open the deployed URL and allow camera access.
- Camera access requires a secure HTTPS deployment and explicit user permission.
- The MediaPipe vision runtime and face model are loaded from their public CDN on first use, so the first model load requires internet access. The app shell is cached for offline reopening, but AI inference is not guaranteed offline until model/runtime assets are deliberately self-hosted and cached.

## Included in this build
- Refreshed responsive dashboard and Arabic-first UI.
- Camera permission and lifecycle handling.
- MediaPipe Face Landmarker with GPU-to-CPU fallback.
- Personal baseline calibration.
- Eye openness, rolling 60-second PERCLOS estimate, yawning candidates, head pose estimate.
- Heuristic fatigue indicator, distraction cue, low-light and face-framing cues.
- Session event log and CSV export.
- Local settings, voice alerts, optional browser notifications, PWA install support.
- Service worker for same-origin application shell caching.

## Important limitations
This is a research and development foundation, not a certified driver-monitoring or automotive safety system. It cannot reliably infer sleepiness from a single face camera, and its fatigue score is heuristic rather than a validated ML classifier. Face pose and yawning are approximate and require device-by-device validation. The app must never be used to justify continuing to drive while tired. A true production-grade system needs representative consented datasets, ground-truth labels, formal validation (false-positive/false-negative rates), robustness testing across glasses/lighting/skin tones/camera positions, privacy/security review, and native Android/iOS integration tests.

## Cross-platform roadmap
Keep the inference and scoring layer platform-independent, then wrap/reimplement camera, notifications, background execution, and lifecycle adapters for Android/iOS. PWA is the current shared prototype; this ZIP does not claim to be a native Android/iOS app or an automotive-certified product.


## Icon compatibility update
The app now uses one consistent purple/teal eye mark across the header, browser favicon, and install icons. PNG icons are supplied at 180, 192, and 512 pixels for broad iOS/Android/browser compatibility; a clean SVG is supplied for modern browsers. The service-worker cache name was bumped to v3 to invalidate the prior shell cache.


## Eye sensitivity modes (v4)
- Auto: uses a fixed normalized eye-closure threshold (0.72) with session calibration.
- Manual: exposes the threshold slider (0.62–0.82). A higher value triggers closure detection at a larger remaining eye opening, so it is more sensitive.
- Adaptive: uses the same threshold while slowly updating the open-eye baseline only when both eyes appear open, blink confidence is low, and head pose is near the calibrated neutral position. This is a conservative heuristic, not a clinically validated adaptive model.
Settings are stored locally in the browser.
